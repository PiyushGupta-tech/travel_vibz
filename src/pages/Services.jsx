import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ArrowRight, Clock, FileText, Star, Users, Briefcase, Sparkles } from 'lucide-react'
import SearchPanel from '../SearchPanel'
import AuroraSky from '../AuroraSky'
import { HOLIDAYS, VISAS, CRUISES, OFFERS, CAB_TYPES } from '../data'
import { EXTRA_DESKS } from '../ExtraBar'
import { useApp } from '../store'
import { generateBuses, money, minutesToHm, prettyDate, todayISO } from '../utils'
import { StaggerGrid, StaggerItem } from '../MotionPrimitives'

export function VisaPage() {
  const { setSearch, startCheckout, currency } = useApp()
  const nav = useNavigate()
  const [params] = useSearchParams()
  const selected = params.get('country')
  useEffect(() => setSearch({ product: 'visa' }), [])

  return (
    <>
      <section className="hero">
        <AuroraSky variant="hero" />
        <div className="container-wide hero-inner">
          <div className="hero-headline">
            <h1>Express global <em>e-visas</em></h1>
          </div>
          <SearchPanel />
        </div>
      </section>
      <section className="section">
        <div className="container grid-3">
          {VISAS.map((v) => (
            <motion.article
              key={v.id}
              className={`visa-card ${selected === v.id ? 'is-selected' : ''}`}
              whileHover={{ y: -5 }}
            >
              <div className="visa-card__top">
                <span className="visa-flag">{v.flag}</span>
                <span className="pill">{v.days}</span>
              </div>
              <h3>{v.country}</h3>
              <p className="meta"><Clock size={13} /> Processing: {v.time}</p>
              <p className="visa-docs"><FileText size={13} /> {v.docs.join(' · ')}</p>
              <div className="visa-card__foot">
                <div className="amt">{money(v.price, currency)}</div>
                <button
                  className="btn-primary fare-btn"
                  type="button"
                  onClick={() => {
                    startCheckout({
                      type: 'visa',
                      title: `${v.country} Visa`,
                      subtitle: `${v.days} · ${v.time}`,
                      base: v.price,
                      pax: { adults: 1, children: 0, infants: 0 },
                    })
                    nav('/book/review')
                  }}
                >
                  Apply <ArrowRight size={14} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  )
}

export function HolidaysPage() {
  const { currency, setSearch } = useApp()
  const [params, setParams] = useSearchParams()
  const cityFilter = params.get('city') || ''
  const [tag, setTag] = useState('All')

  useEffect(() => setSearch({ product: 'holidays' }), [])

  const tags = ['All', ...new Set(HOLIDAYS.map((h) => h.tag))]
  const shown = HOLIDAYS.filter((h) => {
    const matchTag = tag === 'All' || h.tag === tag
    const matchCity = !cityFilter || `${h.title} ${h.place}`.toLowerCase().includes(cityFilter.toLowerCase())
    return matchTag && matchCity
  })

  return (
    <>
      <section className="hero">
        <AuroraSky variant="hero" />
        <div className="container-wide hero-inner">
          <div className="hero-headline">
            <h1>Curated <em>holiday packages</em></h1>
          </div>
          <SearchPanel />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head-row" style={{ marginBottom: 20 }}>
            <div>
              <span className="sec-kicker">All-inclusive getaways</span>
              <h2 style={{ textAlign: 'left' }}>Holiday <b>packages</b></h2>
            </div>
            {cityFilter && (
              <button type="button" className="btn-outline" onClick={() => setParams({})}>
                Clear filter: “{cityFilter}” ×
              </button>
            )}
          </div>

          <div className="faq-cats" style={{ marginBottom: 24 }}>
            {tags.map((t) => (
              <button key={t} type="button" className={tag === t ? 'on' : ''} onClick={() => setTag(t)}>
                {t}
              </button>
            ))}
          </div>

          <StaggerGrid className="pack-row">
            {shown.map((h) => (
              <StaggerItem key={h.id}>
                <Link to={`/holidays/${h.id}`} className="pack">
                  <div className="pack-img">
                    <img src={h.img} alt={h.title} />
                    <span className="tag">{h.tag}</span>
                    <span className="pack-rating"><Star size={12} fill="currentColor" /> {h.rating}</span>
                  </div>
                  <div className="body">
                    <h3>{h.title}</h3>
                    <p>{h.place} · {h.nights}N/{h.days}D</p>
                    <div className="price">{money(h.price, currency)} <small>/ person</small></div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {!shown.length && (
            <div className="empty card">
              No holiday packs match “{cityFilter}”. <button type="button" className="inline-link" onClick={() => { setParams({}); setTag('All') }}>Show all packages</button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export function HolidayDetails() {
  const { id } = useParams()
  const { currency, startCheckout } = useApp()
  const nav = useNavigate()
  const h = HOLIDAYS.find((x) => x.id === id)
  if (!h) return <div className="container empty">Package not found</div>

  return (
    <div className="container detail-page">
      <div className="detail-hero-img">
        <img src={h.img} alt={h.title} />
      </div>
      <div className="detail-head">
        <div>
          <span className="tag">{h.tag}</span>
          <h1>{h.title}</h1>
          <p className="meta">{h.place} · {h.nights} Nights / {h.days} Days · ★ {h.rating}</p>
        </div>
      </div>

      <div className="grid-2" style={{ margin: '20px 0' }}>
        <div className="card">
          <h3>What’s included</h3>
          <ul className="check-list">
            {h.includes.map((i) => <li key={i}><Check size={15} /> {i}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3>Day-by-day itinerary</h3>
          <ol className="itinerary-list">
            {h.itinerary.map((i, n) => (
              <li key={n}><span>Day {n + 1}</span><b>{i}</b></li>
            ))}
          </ol>
        </div>
      </div>

      <div className="card detail-book-card">
        <div>
          <h3>All-inclusive package price</h3>
          <p className="meta">Includes flights, curated stays, transfers & sightseeing</p>
        </div>
        <div className="detail-book-right">
          <div className="amt">{money(h.price, currency)} <small>/ person</small></div>
          <button
            className="btn-primary"
            type="button"
            onClick={() => {
              startCheckout({
                type: 'holiday',
                title: h.title,
                subtitle: `${h.place} · ${h.nights}N/${h.days}D`,
                base: h.price * 2,
                pax: { adults: 2, children: 0, infants: 0 },
              })
              nav('/book/review')
            }}
          >
            Book package <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}

export function BusPage() {
  const { setSearch, search } = useApp()
  const nav = useNavigate()
  useEffect(() => setSearch({ product: 'bus' }), [])

  const routes = [
    ['Mumbai', 'Goa', '₹899'],
    ['Bengaluru', 'Chennai', '₹649'],
    ['New Delhi', 'Jaipur', '₹599'],
    ['Hyderabad', 'Bengaluru', '₹799'],
  ]

  return (
    <>
      <section className="hero">
        <AuroraSky variant="hero" />
        <div className="container-wide hero-inner">
          <div className="hero-headline">
            <h1>Intercity <em>AC sleeper & Volvo</em> buses</h1>
          </div>
          <SearchPanel />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <span className="sec-kicker">Popular corridors</span>
          <h2>Top bus <b>routes</b></h2>
          <div className="grid-4" style={{ marginTop: 24 }}>
            {routes.map(([from, to, price]) => (
              <motion.button
                key={`${from}-${to}`}
                type="button"
                className="card route-tile"
                whileHover={{ y: -4 }}
                onClick={() => {
                  setSearch({ busFrom: from, busTo: to })
                  nav(`/bus/results?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${search.busDate}`)
                }}
              >
                <small>Overnight AC Sleeper</small>
                <h3>{from} → {to}</h3>
                <b>From {price}</b>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function BusResults() {
  const [params] = useSearchParams()
  const { currency, startCheckout } = useApp()
  const nav = useNavigate()
  const from = params.get('from') || 'Mumbai'
  const to = params.get('to') || 'Goa'
  const date = params.get('date') || todayISO()
  const buses = useMemo(() => generateBuses({ from, to, date }), [from, to, date])

  return (
    <div className="results-shell">
      <div className="page-head">
        <div className="container"><SearchPanel compact /></div>
      </div>
      <div className="container" style={{ padding: '28px 0 48px' }}>
        <div className="results-title-bar">
          <div>
            <h2>{from} → {to}</h2>
            <p className="results-sub">{prettyDate(date)} · AC Sleeper & Multi-Axle Volvo</p>
          </div>
          <span className="results-count">{buses.length} buses</span>
        </div>

        {buses.map((b, idx) => (
          <motion.article
            key={b.id}
            className="bus-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04 }}
          >
            <div>
              <div className="airline">
                <b>{b.operator}</b>
                <span className="pill">{b.type}</span>
                <span className="meta">★ {b.rating} · {b.seats} seats left</span>
              </div>
              <div className="times">
                <div className="t">{b.depTime}</div>
                <div className="path">
                  <span>{minutesToHm(b.duration)}</span>
                  <div className="path-line"><i /></div>
                </div>
                <div className="t">{b.arrTime}</div>
              </div>
            </div>
            <div className="fare">
              <div className="amt">{money(b.price, currency)}</div>
              <button
                className="btn-primary fare-btn"
                type="button"
                onClick={() => {
                  startCheckout({
                    type: 'bus',
                    title: `${b.operator} (${from} → ${to})`,
                    subtitle: `${prettyDate(date)} · ${b.depTime} · ${b.type}`,
                    base: b.price,
                    pax: { adults: 1, children: 0, infants: 0 },
                  })
                  nav('/book/review')
                }}
              >
                Book seat <ArrowRight size={14} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}

export function CruisePage() {
  const { currency, startCheckout, setSearch } = useApp()
  const nav = useNavigate()
  useEffect(() => setSearch({ product: 'cruise' }), [])

  return (
    <>
      <section className="hero">
        <AuroraSky variant="hero" />
        <div className="container-wide hero-inner">
          <div className="hero-headline">
            <h1>Ocean & coastal <em>cruise voyages</em></h1>
          </div>
          <SearchPanel />
        </div>
      </section>
      <section className="section">
        <div className="container grid-2">
          {CRUISES.map((c) => (
            <motion.article key={c.id} className="cruise-card" whileHover={{ y: -5 }}>
              <div className="pack-img" style={{ borderRadius: 14, height: 220 }}>
                <img src={c.img} alt={c.title} />
                <span className="tag">{c.line}</span>
              </div>
              <div className="cruise-card__body">
                <div>
                  <h3>{c.title}</h3>
                  <p className="meta">Sailing from {c.from} · {c.nights} nights · All meals included</p>
                </div>
                <div className="cruise-card__foot">
                  <div className="amt">{money(c.price, currency)}</div>
                  <button
                    className="btn-primary fare-btn"
                    type="button"
                    onClick={() => {
                      startCheckout({
                        type: 'cruise',
                        title: c.title,
                        subtitle: `${c.line} · ${c.nights}N from ${c.from}`,
                        base: c.price,
                        pax: { adults: 2, children: 0, infants: 0 },
                      })
                      nav('/book/review')
                    }}
                  >
                    Hold cabin <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  )
}

export function CabsPage() {
  const { currency, startCheckout, search, setSearch } = useApp()
  const nav = useNavigate()
  useEffect(() => setSearch({ product: 'cabs' }), [])

  return (
    <>
      <section className="hero">
        <AuroraSky variant="hero" />
        <div className="container-wide hero-inner">
          <div className="hero-headline">
            <h1>On-time airport & <em>city transfers</em></h1>
          </div>
          <SearchPanel />
        </div>
      </section>
      <section className="section">
        <div className="container grid-4">
          {CAB_TYPES.map((c) => (
            <motion.article key={c.id} className="card cab-card" whileHover={{ y: -5 }}>
              <span className="pill">{c.tag}</span>
              <h3>{c.name}</h3>
              <p className="meta"><Users size={13} /> {c.seats} seats · <Briefcase size={13} /> {c.bags} bags</p>
              <p className="meta">₹{c.fare}/km · {c.eta}</p>
              <p className="cab-route">{search.cabPickup} → {search.cabDrop}</p>
              <div className="amt" style={{ margin: '12px 0' }}>{money(c.fare * 18 * 12, currency)}</div>
              <button
                className="btn-primary"
                type="button"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  startCheckout({
                    type: 'cab',
                    title: `${c.name} Transfer`,
                    subtitle: `${search.cabPickup} → ${search.cabDrop} · ${search.cabDate}`,
                    base: c.fare * 18 * 12,
                    pax: { adults: 1, children: 0, infants: 0 },
                  })
                  nav('/book/review')
                }}
              >
                Book cab <ArrowRight size={14} />
              </button>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  )
}

export function OffersPage() {
  const { applyCoupon, coupon } = useApp()
  return (
    <section className="section offers-stage offers-stage--page">
      <AuroraSky variant="stage" />
      <div className="container offers-stage__content">
        <span className="sec-kicker light"><Sparkles size={13} /> Deals & promo codes</span>
        <h2>Handpicked <b>offers</b></h2>
        <p className="lead">Tap any coupon code to apply it straight to your next checkout.</p>
        <StaggerGrid className="offer-row">
          {OFFERS.map((o) => {
            const applied = coupon?.code === o.code
            return (
              <StaggerItem key={o.id}>
                <motion.article className="offer-card" style={{ background: o.gradient }} whileHover={{ y: -5 }}>
                  <div>
                    <span className="offer-badge">{o.badge}</span>
                    <h3>{o.title}</h3>
                    <p>{o.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    className={`code-chip ${applied ? 'applied' : ''}`}
                    onClick={() => applyCoupon(o.code)}
                  >
                    {applied ? <><Check size={14} /> {o.code} · Applied</> : <>{o.code} · Tap to apply</>}
                  </button>
                </motion.article>
              </StaggerItem>
            )
          })}
        </StaggerGrid>
      </div>
    </section>
  )
}

export function ExtraDeskPage() {
  const { slug } = useParams()
  const desk = EXTRA_DESKS[slug]
  if (!desk) return <Navigate to="/" replace />
  return (
    <div className="info-page">
      <header className="info-hero">
        <AuroraSky variant="stage" />
        <div className="container info-hero__inner">
          <nav className="info-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span><i>/</i> {desk.title}</span>
          </nav>
          <p className="info-kicker">{desk.kicker}</p>
          <h1>{desk.title}</h1>
          <p className="lead">{desk.lead}</p>
        </div>
      </header>
      <section className="section">
        <div className="container" style={{ maxWidth: 780 }}>
          <ul className="desk-points">
            {desk.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <p style={{ marginTop: 26 }}>
            <Link className="btn-primary" to="/contact">Talk to this desk <ArrowRight size={15} /></Link>
          </p>
        </div>
      </section>
    </div>
  )
}
