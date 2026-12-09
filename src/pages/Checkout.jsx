import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Printer, Ticket, Shield, Utensils, CreditCard, ArrowRight } from 'lucide-react'
import { useApp } from '../store'
import { money, minutesToHm, isEmail, isPhone, isUpi, cardOk, makePnr, prettyDate } from '../utils'
import { COMPANY } from '../data'

const STEPS = ['Review', 'Travellers', 'Seats', 'Pay', 'Ticket']

function FareBox({ checkout, extras, coupon, currency }) {
  const pax = (checkout.pax.adults || 1) + (checkout.pax.children || 0)
  const disc = coupon ? coupon.save : 0
  const total = Math.max(499, checkout.base + extras - disc)
  return (
    <aside className="card summary">
      <h3>Fare summary</h3>
      <div className="row"><span>Base fare × {pax}</span><b>{money(checkout.base, currency)}</b></div>
      <div className="row"><span>Add-ons & seats</span><b>{money(extras, currency)}</b></div>
      <div className="row"><span>Coupon savings</span><b className="save-amt">− {money(disc, currency)}</b></div>
      <div className="row total"><span>Total payable</span><b>{money(total, currency)}</b></div>
      {coupon && <p className="meta" style={{ marginTop: 8 }}>Promo <b>{coupon.code}</b> applied</p>}
    </aside>
  )
}

function FlightBits({ flights }) {
  return flights.map((f) => (
    <div key={f.id} className="card">
      <div className="airline" style={{ marginBottom: 6 }}>
        <span className="dot" style={{ background: f.color }} />
        <b>{f.airlineName} {f.number}</b>
        <span className="pill">{f.fareType}</span>
      </div>
      <h3>{f.fromCity} ({f.from}) → {f.toCity} ({f.to})</h3>
      <p style={{ marginTop: 4 }}>{prettyDate(f.date)} · {f.depTime} – {f.arrTime} · {minutesToHm(f.duration)}</p>
      <p className="meta" style={{ marginTop: 6 }}>{f.cabin} · {f.baggage} check-in · {f.cabinBag} cabin</p>
    </div>
  ))
}

export default function Checkout() {
  const { step } = useParams()
  const allowed = ['review', 'travellers', 'seats', 'pay']
  const { checkout, coupon, applyCoupon, clearCoupon, currency, user, saveBooking, notify } = useApp()
  const nav = useNavigate()

  const [code, setCode] = useState(coupon?.code || '')
  const [insurance, setInsurance] = useState(false)
  const [meals, setMeals] = useState(false)

  const paxCount = checkout
    ? Math.max(1, (checkout.pax.adults || 1) + (checkout.pax.children || 0) + (checkout.pax.infants || 0))
    : 1

  const [people, setPeople] = useState(() =>
    Array.from({ length: paxCount }, (_, i) => ({
      title: 'Mr',
      first: i === 0 && user ? user.name.split(' ')[0] : '',
      last: i === 0 && user ? user.name.split(' ').slice(1).join(' ') : '',
      dob: '',
      gender: 'male',
    })),
  )

  useEffect(() => {
    setPeople((prev) => {
      if (prev.length === paxCount) return prev
      return Array.from({ length: paxCount }, (_, i) =>
        prev[i] || {
          title: 'Mr',
          first: i === 0 && user ? user.name.split(' ')[0] : '',
          last: i === 0 && user ? user.name.split(' ').slice(1).join(' ') : '',
          dob: '',
          gender: 'male',
        },
      )
    })
  }, [paxCount, user])

  const [contact, setContact] = useState({ email: user?.email || '', phone: user?.phone || '' })
  const [seats, setSeats] = useState([])
  const [pay, setPay] = useState('upi')
  const [upi, setUpi] = useState('')
  const [card, setCard] = useState({ number: '', name: '', exp: '', cvv: '' })
  const [errors, setErrors] = useState({})

  const extras =
    (insurance ? 349 * Math.max(1, checkout?.pax.adults || 1) : 0) +
    (meals ? 450 * Math.max(1, checkout?.pax.adults || 1) : 0) +
    seats.length * 250
  const total = checkout ? Math.max(499, checkout.base + extras - (coupon?.save || 0)) : 0

  const occupied = useMemo(() => new Set(['1A', '2C', '5D', '8F', '12B', '15E']), [])

  if (!allowed.includes(step)) return <Navigate to="/" replace />
  if (!checkout) return <Navigate to="/" replace />

  const nextPeople = () => {
    const e = {}
    people.forEach((p, i) => {
      if (!p.first.trim() || !p.last.trim()) e[`p${i}`] = 'Enter first and last name'
    })
    if (!isEmail(contact.email)) e.email = 'Valid email required'
    if (!isPhone(contact.phone)) e.phone = 'Enter a 10-digit Indian mobile number'
    setErrors(e)
    if (Object.keys(e).length) return
    nav(checkout.type === 'flight' ? '/book/seats' : '/book/pay')
  }

  const payNow = () => {
    const e = {}
    if (pay === 'upi' && !isUpi(upi)) e.pay = 'Enter a valid UPI ID (e.g. name@okaxis)'
    if (pay === 'card') {
      if (!cardOk(card.number)) e.pay = 'Enter a 16-digit card number'
      else if (!/^\d{2}\/\d{2}$/.test(card.exp)) e.pay = 'Expiry must be MM/YY'
      else if (!/^\d{3}$/.test(card.cvv)) e.pay = 'CVV must be 3 digits'
      else if (!card.name.trim()) e.pay = 'Name on card is required'
    }
    setErrors(e)
    if (Object.keys(e).length) return
    const booking = saveBooking({
      id: makePnr(),
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      type: checkout.type,
      checkout,
      people,
      contact,
      seats,
      insurance,
      meals,
      total,
      coupon: coupon?.code || null,
      payment: pay,
    })
    notify('Payment confirmed — e-ticket issued!')
    nav(`/book/confirmation/${booking.id}`)
  }

  const stepIndex = allowed.indexOf(step)

  return (
    <div className="container checkout-wrap">
      <div className="steps">
        {STEPS.map((s, i) => (
          <span key={s} className={i <= stepIndex ? 'on' : ''}>
            <b>{i < stepIndex ? <Check size={13} /> : i + 1}</b>
            {s}
          </span>
        ))}
      </div>

      {step === 'review' && (
        <div className="checkout">
          <div>
            {checkout.type === 'flight' ? (
              <FlightBits flights={checkout.flights} />
            ) : (
              <div className="card">
                <span className="pill" style={{ marginBottom: 8 }}>{checkout.type}</span>
                <h3>{checkout.title}</h3>
                <p className="meta" style={{ marginTop: 4 }}>{checkout.subtitle}</p>
              </div>
            )}

            <div className="card">
              <h3>Trip add-ons & promo code</h3>
              <label className="addon-check">
                <input type="checkbox" checked={insurance} onChange={(e) => setInsurance(e.target.checked)} />
                <Shield size={16} />
                <span>Travel protection & baggage cover · <b>₹349 / adult</b></span>
              </label>
              <label className="addon-check">
                <input type="checkbox" checked={meals} onChange={(e) => setMeals(e.target.checked)} />
                <Utensils size={16} />
                <span>Chef meal + beverage combo · <b>₹450 / adult</b></span>
              </label>
              <div className="coupon-bar">
                <input className="search-box" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter coupon (SWADES, PARDES, STAY75)" />
                <button type="button" className="btn-outline" onClick={() => applyCoupon(code)}>Apply</button>
                {coupon && <button type="button" className="btn-outline" onClick={clearCoupon}>Remove</button>}
              </div>
            </div>

            <button className="btn-primary" type="button" onClick={() => nav('/book/travellers')}>
              Continue to travellers <ArrowRight size={16} />
            </button>
          </div>
          <FareBox checkout={checkout} extras={extras} coupon={coupon} currency={currency} />
        </div>
      )}

      {step === 'travellers' && (
        <div className="checkout">
          <div>
            {people.map((p, i) => (
              <div className="card" key={i}>
                <h3>
                  Traveller {i + 1}{' '}
                  <small className="meta">
                    {i < checkout.pax.adults ? '(Adult)' : i < checkout.pax.adults + checkout.pax.children ? '(Child)' : '(Infant)'}
                  </small>
                </h3>
                <div className="form-grid">
                  <label>
                    Title
                    <select value={p.title} onChange={(e) => setPeople((arr) => arr.map((x, idx) => (idx === i ? { ...x, title: e.target.value } : x)))}>
                      <option>Mr</option><option>Ms</option><option>Mrs</option><option>Mstr</option>
                    </select>
                  </label>
                  <label>
                    Gender
                    <select value={p.gender} onChange={(e) => setPeople((arr) => arr.map((x, idx) => (idx === i ? { ...x, gender: e.target.value } : x)))}>
                      <option value="male">Male</option><option value="female">Female</option><option value="other">Other</option>
                    </select>
                  </label>
                  <label>
                    First name
                    <input
                      className={errors[`p${i}`] ? 'error' : ''}
                      value={p.first}
                      placeholder="As on ID / passport"
                      onChange={(e) => setPeople((arr) => arr.map((x, idx) => (idx === i ? { ...x, first: e.target.value } : x)))}
                    />
                  </label>
                  <label>
                    Last name
                    <input
                      className={errors[`p${i}`] ? 'error' : ''}
                      value={p.last}
                      placeholder="Surname"
                      onChange={(e) => setPeople((arr) => arr.map((x, idx) => (idx === i ? { ...x, last: e.target.value } : x)))}
                    />
                  </label>
                </div>
                {errors[`p${i}`] && <p className="err">{errors[`p${i}`]}</p>}
              </div>
            ))}

            <div className="card">
              <h3>Contact details</h3>
              <p className="meta" style={{ marginBottom: 10 }}>E-ticket and boarding updates will be sent here.</p>
              <div className="form-grid">
                <label>
                  Email
                  <input className={errors.email ? 'error' : ''} value={contact.email} placeholder="you@example.com" onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                </label>
                <label>
                  Mobile (10-digit)
                  <input className={errors.phone ? 'error' : ''} value={contact.phone} placeholder="9876543210" onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
                </label>
              </div>
              {(errors.email || errors.phone) && <p className="err">{errors.email || errors.phone}</p>}
            </div>

            <button className="btn-primary" type="button" onClick={nextPeople}>
              {checkout.type === 'flight' ? 'Continue to seats' : 'Continue to payment'} <ArrowRight size={16} />
            </button>
          </div>
          <FareBox checkout={checkout} extras={extras} coupon={coupon} currency={currency} />
        </div>
      )}

      {step === 'seats' && (
        <div className="checkout">
          <div className="card">
            <h3>Select cabin seats (optional)</h3>
            <p className="meta">₹250 per seat. Skip for free random seat assignment at check-in.</p>
            <div className="seat-legend">
              <span><i className="leg-avail" /> Available</span>
              <span><i className="leg-sel" /> Selected</span>
              <span><i className="leg-taken" /> Occupied</span>
            </div>
            <div className="seat-map">
              {Array.from({ length: 16 }, (_, i) => i + 1).map((r) => (
                <div className="seat-row" key={r}>
                  <span className="row-num">{r}</span>
                  {['A', 'B', 'C'].map((c) => {
                    const id = `${r}${c}`
                    const taken = occupied.has(id)
                    const sel = seats.includes(id)
                    return (
                      <motion.button
                        key={id}
                        type="button"
                        disabled={taken}
                        whileTap={{ scale: 0.88 }}
                        className={`seat ${taken ? 'taken' : ''} ${sel ? 'sel' : ''}`}
                        onClick={() =>
                          setSeats((s) => {
                            if (s.includes(id)) return s.filter((x) => x !== id)
                            if (s.length >= Math.max(1, checkout.pax.adults + checkout.pax.children)) return s
                            return [...s, id]
                          })
                        }
                      >
                        {c}
                      </motion.button>
                    )
                  })}
                  <span className="aisle" />
                  {['D', 'E', 'F'].map((c) => {
                    const id = `${r}${c}`
                    const taken = occupied.has(id)
                    const sel = seats.includes(id)
                    return (
                      <motion.button
                        key={id}
                        type="button"
                        disabled={taken}
                        whileTap={{ scale: 0.88 }}
                        className={`seat ${taken ? 'taken' : ''} ${sel ? 'sel' : ''}`}
                        onClick={() =>
                          setSeats((s) => {
                            if (s.includes(id)) return s.filter((x) => x !== id)
                            if (s.length >= Math.max(1, checkout.pax.adults + checkout.pax.children)) return s
                            return [...s, id]
                          })
                        }
                      >
                        {c}
                      </motion.button>
                    )
                  })}
                </div>
              ))}
            </div>
            <p className="meta" style={{ marginTop: 12 }}>Selected seats: <b>{seats.join(', ') || 'None'}</b></p>
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button className="btn-outline" type="button" onClick={() => nav('/book/pay')}>Skip seats</button>
              <button className="btn-primary" type="button" onClick={() => nav('/book/pay')}>Continue to pay <ArrowRight size={15} /></button>
            </div>
          </div>
          <FareBox checkout={checkout} extras={extras} coupon={coupon} currency={currency} />
        </div>
      )}

      {step === 'pay' && (
        <div className="checkout">
          <div className="card">
            <h3><CreditCard size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} /> Payment</h3>
            <p className="meta">Secured by {COMPANY.brand}. Demo checkout — no real money is debited.</p>
            <div className="pay-methods">
              {[['upi', 'UPI'], ['card', 'Credit / Debit'], ['net', 'Net banking'], ['wallet', 'Wallet']].map(([id, l]) => (
                <button key={id} type="button" className={pay === id ? 'on' : ''} onClick={() => setPay(id)}>{l}</button>
              ))}
            </div>

            {pay === 'upi' && (
              <div className="form-grid one">
                <label>UPI ID<input value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="traveller@oksbi" /></label>
              </div>
            )}
            {pay === 'card' && (
              <div className="form-grid">
                <label>Card number<input value={card.number} placeholder="16 digits" onChange={(e) => setCard({ ...card, number: e.target.value.replace(/\D/g, '').slice(0, 16) })} /></label>
                <label>Name on card<input value={card.name} placeholder="Cardholder name" onChange={(e) => setCard({ ...card, name: e.target.value })} /></label>
                <label>Expiry (MM/YY)<input value={card.exp} placeholder="08/29" onChange={(e) => setCard({ ...card, exp: e.target.value })} /></label>
                <label>CVV<input value={card.cvv} placeholder="123" onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })} /></label>
              </div>
            )}
            {pay === 'net' && (
              <div className="form-grid one">
                <label>Select bank
                  <select><option>HDFC Bank</option><option>ICICI Bank</option><option>SBI</option><option>Axis Bank</option><option>Kotak Mahindra</option></select>
                </label>
              </div>
            )}
            {pay === 'wallet' && (
              <p style={{ padding: '10px 0' }}>Pay instantly with <b>{COMPANY.brand} Wallet</b> (demo credit auto-applied).</p>
            )}
            {errors.pay && <p className="err">{errors.pay}</p>}

            <button className="btn-primary" type="button" style={{ marginTop: 18 }} onClick={payNow}>
              Pay {money(total, currency)} <ArrowRight size={16} />
            </button>
          </div>
          <FareBox checkout={checkout} extras={extras} coupon={coupon} currency={currency} />
        </div>
      )}
    </div>
  )
}

export function Confirmation() {
  const { id } = useParams()
  const { bookings, currency } = useApp()
  const booking = bookings.find((b) => b.id === id)
  if (!booking) return <div className="container empty">Ticket not found. <Link className="inline-link" to="/bookings">View My Bookings</Link></div>
  const f = booking.checkout.flights?.[0]

  return (
    <div className="container" style={{ padding: '32px 0 56px' }}>
      <motion.div
        className="ticket"
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="ticket-top">
          <div>
            <div className="ticket-badge"><Ticket size={14} /> E-TICKET · {booking.status.toUpperCase()}</div>
            <h2>PNR {booking.id}</h2>
          </div>
          <div className="ticket-price">{money(booking.total, currency)}</div>
        </div>

        <div className="ticket-body">
          {booking.checkout.type === 'flight' ? (
            booking.checkout.flights.map((fl) => (
              <div key={fl.id} className="ticket-seg">
                <h3>{fl.fromCity} ({fl.from}) → {fl.toCity} ({fl.to})</h3>
                <p>{fl.airlineName} {fl.number} · {prettyDate(fl.date)} · {fl.depTime} – {fl.arrTime}</p>
              </div>
            ))
          ) : (
            <div className="ticket-seg">
              <h3>{booking.checkout.title}</h3>
              <p>{booking.checkout.subtitle}</p>
            </div>
          )}

          <h4>Passengers</h4>
          <ul className="ticket-pax">
            {booking.people.map((p, i) => (
              <li key={i}>
                {p.title} {p.first} {p.last}
                {booking.seats[i] ? <span className="pill">Seat {booking.seats[i]}</span> : null}
              </li>
            ))}
          </ul>

          <p className="meta">Confirmation sent to {booking.contact.email} · +91 {booking.contact.phone}</p>
          <div className="barcode" style={{ margin: '18px 0' }} />
          <p className="meta">
            Issued by {COMPANY.brand}, {COMPANY.address}. Helpline {COMPANY.phone}.{' '}
            {f ? `Cabin bag ${f.cabinBag}, check-in ${f.baggage}.` : ''}
          </p>

          <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
            <button className="btn-primary" type="button" onClick={() => window.print()}>
              <Printer size={15} /> Print / Save PDF
            </button>
            <Link className="btn-outline" to="/bookings">My bookings</Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
