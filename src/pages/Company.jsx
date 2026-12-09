import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, ChevronDown, Clock, Mail, MapPin, MessageSquare, Phone, Search, Send, ShieldCheck, Sparkles, User } from 'lucide-react'
import AuroraSky from '../AuroraSky'
import { useApp } from '../store'
import { isEmail } from '../utils'
import { COMPANY } from '../data'
import SocialLinks from '../SocialLinks'
import { StaggerGrid, StaggerItem } from '../MotionPrimitives'

function PageHero({ kicker, title, lead, crumbs }) {
  return (
    <header className="info-hero">
      <AuroraSky variant="stage" />
      <div className="container info-hero__inner">
        <nav className="info-crumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs?.map((c) => (
            <span key={c}><i>/</i> {c}</span>
          ))}
        </nav>
        <p className="info-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </header>
  )
}

const BRANCHES = [
  { city: 'New Delhi', tag: 'Headquarters', address: COMPANY.address, phone: COMPANY.phone, hours: 'Open 24×7', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80' },
  { city: 'Mumbai', tag: 'West desk', address: 'Bandra Kurla Complex, Mumbai 400051', phone: '022 6124 4020', hours: 'Open 24×7', img: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=900&q=80' },
  { city: 'Jaipur', tag: 'Rajasthan desk', address: 'Malviya Nagar, Jaipur 302017', phone: '0141 402 4020', hours: '9:00 – 21:00', img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80' },
  { city: 'Bengaluru', tag: 'South desk', address: 'MG Road, Ashok Nagar, Bengaluru 560001', phone: '080 4092 4020', hours: '9:00 – 21:00', img: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80' },
  { city: 'Kochi', tag: 'Kerala desk', address: 'Marine Drive, Ernakulam, Kochi 682031', phone: '0484 238 4020', hours: '9:30 – 20:30', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80' },
  { city: 'Dubai', tag: 'UAE desk', address: 'Sheikh Zayed Road, Trade Centre, Dubai', phone: '+971 4 320 4020', hours: '9:00 – 22:00', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80' },
]

export function AboutPage() {
  return (
    <div className="info-page">
      <PageHero
        kicker="Our story"
        title={`About ${COMPANY.brand}`}
        lead="One serene, high-speed travel platform for modern explorers — compare clearly, check out in minutes, manage every trip after."
        crumbs={['About us']}
      />
      <section className="section">
        <div className="container">
          <StaggerGrid className="stat-grid">
            {[
              ['400+', 'Airlines compared'],
              ['2,000+', 'Cities & stays'],
              ['7', 'Travel verticals'],
              ['24×7', 'Live concierge'],
            ].map(([n, l]) => (
              <StaggerItem key={l}>
                <article className="stat-card">
                  <b>{n}</b>
                  <span>{l}</span>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="section info-split">
        <div className="container grid-2">
          <div>
            <p className="sec-kicker">Who we are</p>
            <h2 style={{ textAlign: 'left' }}>Travel that feels <b>effortless</b></h2>
            <p style={{ marginTop: 12 }}>
              {COMPANY.brand} is crafted for real trip planning: pick a route, compare nonstop vs one-stop,
              bundle a boutique hotel or express visa, and lock a PNR before fares shift.
            </p>
            <p style={{ marginTop: 10 }}>
              Flights, hotels, curated holidays, visas, buses, cruises and airport transfers live under one roof —
              complete with weekly promo codes, interactive seat maps and instant e-tickets.
            </p>
            <p className="meta" style={{ marginTop: 14 }}>
              {COMPANY.brand}<br />
              {COMPANY.address}<br />
              <a href={COMPANY.phoneHref}>{COMPANY.phone}</a> · <a href={COMPANY.emailHref}>{COMPANY.email}</a>
            </p>
            <div className="info-actions">
              <Link className="btn-primary" to="/">Search flights <ArrowRight size={15} /></Link>
              <Link className="btn-outline" to="/contact">Branches / Contact</Link>
            </div>
          </div>
          <div className="about-mosaic">
            <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=80" alt="Aircraft wing above clouds" />
            <img src="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80" alt="City skyline at dusk" />
            <img src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80" alt="Overwater lagoon stay" />
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <h2>What sets us <b>apart</b></h2>
          <p className="lead">Zero visual clutter. Transparent fares. A human desk that answers when plans change.</p>
          <div className="why" style={{ marginTop: 28 }}>
            {[
              ['Faster compare', 'Smart filters for stops, airlines, departure windows and speed so the ideal flight surfaces first.'],
              ['One itinerary', 'Flights, stays, curated holidays, express visas, buses, cruises and cabs share one My Bookings trail.'],
              ['Instant PNR & seats', 'Interactive aircraft seat maps, meal preferences, weekly promo codes and printable e-tickets in seconds.'],
              ['Always reachable', '24×7 AI + human concierge on every page plus 6 flagship city lounges across India & UAE.'],
            ].map(([t, p]) => (
              <article key={t} className="value-card">
                <h3>{t}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="sec-kicker" style={{ textAlign: 'center' }}>Our journey</p>
          <h2>Milestones that shaped <b>{COMPANY.brand}</b></h2>
          <p className="lead">From a boutique flight desk in New Delhi to a full-stack multi-vertical travel platform.</p>
          <div className="grid-4" style={{ marginTop: 28 }}>
            {[
              ['2022', 'Born in New Delhi', 'Launched our flagship Connaught Place travel desk with a promise of transparent, zero-clutter airfare booking.'],
              ['2023', '400+ Airlines & Stays', 'Expanded into live multi-airline comparisons, round-trip locks, and 2,000+ curated boutique hotels worldwide.'],
              ['2024', '6 India & UAE Lounges', 'Opened dedicated walk-in concierge lounges in Mumbai, Jaipur, Bengaluru, Kochi, and Sheikh Zayed Road, Dubai.'],
              ['2026', '7 Unified Verticals', 'Brought Flights, Hotels, Holidays, Visas, Buses, Cruises and Cabs together with instant PNRs and 24×7 live support.'],
            ].map(([yr, title, desc]) => (
              <motion.article key={yr} className="value-card" whileHover={{ y: -4 }}>
                <span className="tag" style={{ marginBottom: 10, display: 'inline-block' }}>{yr}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export function ContactPage() {
  const { notify } = useApp()
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: 'New Delhi', msg: '' })
  const [err, setErr] = useState('')

  const [sending, setSending] = useState(false)
  const [sentRef, setSentRef] = useState(null)
  const activeBranch = BRANCHES.find((b) => b.city === form.city) || BRANCHES[0]
  const QUICK_TOPICS = [
    { label: 'Flight change / upgrade', text: 'Hi, I need help with a flight change or seat upgrade for my booking: ' },
    { label: 'Visa verification', text: 'Hi, I would like document verification for an upcoming visa application: ' },
    { label: 'Custom holiday', text: 'Hi, please help me plan a custom holiday itinerary for: ' },
    { label: 'Corporate / MICE', text: 'Hi, we have a corporate group travel enquiry for: ' },
  ]

  const send = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setErr('Please enter your name')
    if (!isEmail(form.email)) return setErr('Enter a valid email')
    if (!form.msg.trim()) return setErr('Tell us how we can help')
    setErr('')
    setSending(true)
    const chosenCity = form.city
    const refId = `TVZ-${Math.floor(1000 + Math.random() * 9000)}`
    setTimeout(() => {
      setSending(false)
      setSentRef({ id: refId, city: chosenCity, name: form.name.trim(), email: form.email.trim() })
      notify(`Message dispatched! Reference ${refId} assigned to our ${chosenCity} desk.`)
      setForm({ name: '', email: '', phone: '', city: chosenCity, msg: '' })
    }, 650)
  }

  return (
    <div className="info-page">
      <PageHero
        kicker="Say hello"
        title="Branches & Contact"
        lead="Visit a city lounge, call our 24×7 helpline, or drop a message — our travel specialists are ready to help."
        crumbs={['Contact']}
      />
      <section className="section">
        <div className="container contact-strip">
          <div>
            <b>Helpline</b>
            <p><a href={COMPANY.phoneHref}>{COMPANY.phone}</a></p>
          </div>
          <div>
            <b>Email</b>
            <p><a href={COMPANY.emailHref}>{COMPANY.email}</a></p>
          </div>
          <div>
            <b>Headquarters</b>
            <p className="office">{COMPANY.brand}<br />{COMPANY.address}</p>
          </div>
          <div>
            <b>Social</b>
            <SocialLinks />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2>City <b>lounges</b></h2>
          <p className="lead">Ticketing assistance, visa drop-off and bespoke holiday planning across 6 hubs.</p>
          <div className="branch-grid">
            {BRANCHES.map((b) => (
              <motion.article key={b.city} className="branch-card" whileHover={{ y: -4 }}>
                <img src={b.img} alt={b.city} />
                <div className="body">
                  <span className="tag">{b.tag}</span>
                  <h3>{b.city}</h3>
                  <p>{b.address}</p>
                  <p className="meta">{b.phone} · {b.hours}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section concierge-section">
        <div className="container concierge-grid">
          <motion.div
            className="concierge-info"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="concierge-live">
              <span className="concierge-live__dot" />
              <span>24×7 Concierge Desk · Online</span>
              <span className="concierge-live__sep">•</span>
              <Clock size={13} />
              <span>Avg reply ~12 mins</span>
            </div>

            <p className="sec-kicker" style={{ marginTop: 14 }}>Write to us</p>
            <h2 style={{ textAlign: 'left' }}>Same-day <b>response</b></h2>
            <p className="concierge-lead">
              Share a PNR, visa query or corporate group movement. Pick your nearest lounge so the right specialist responds.
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeBranch.city}
                className="lounge-preview"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <div className="lounge-preview__head">
                  <span className="lounge-preview__badge"><MapPin size={13} /> Active Desk · {activeBranch.city}</span>
                  <span className="lounge-preview__tag">{activeBranch.tag}</span>
                </div>
                <p className="lounge-preview__addr">{activeBranch.address}</p>
                <p className="lounge-preview__meta">{activeBranch.phone} · {activeBranch.hours}</p>
              </motion.div>
            </AnimatePresence>

            <div className="topic-picker">
              <p className="topic-picker__label"><Sparkles size={13} /> Quick-fill a topic</p>
              <div className="topic-chips">
                {QUICK_TOPICS.map((t) => (
                  <motion.button
                    key={t.label}
                    type="button"
                    className="topic-chip"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setSentRef(null)
                      setForm((f) => ({ ...f, msg: f.msg ? f.msg : t.text }))
                    }}
                  >
                    {t.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="concierge-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <AnimatePresence mode="wait">
              {sentRef ? (
                <motion.div
                  key="sent"
                  className="dispatch-success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className="dispatch-success__icon"
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  >
                    <CheckCircle2 size={36} />
                  </motion.div>
                  <span className="dispatch-success__ref">Reference #{sentRef.id}</span>
                  <h3>Dispatched to {sentRef.city} Desk</h3>
                  <p>
                    Thank you, <b>{sentRef.name}</b>. A specialist at our {sentRef.city} lounge has received your enquiry and will reply to <b>{sentRef.email}</b> shortly.
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setSentRef(null)}
                  >
                    Send another message <ArrowRight size={15} />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="concierge-form"
                  onSubmit={send}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="concierge-form__top">
                    <h3>Direct Concierge Enquiry</h3>
                    <span>Encrypted · Instant routing</span>
                  </div>

                  <div className="form-grid">
                    <label className="c-field">
                      <span>Name</span>
                      <div className="c-input-wrap">
                        <User size={15} />
                        <input
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => { setErr(''); setForm({ ...form, name: e.target.value }) }}
                        />
                      </div>
                    </label>

                    <label className="c-field">
                      <span>Email</span>
                      <div className="c-input-wrap">
                        <Mail size={15} />
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => { setErr(''); setForm({ ...form, email: e.target.value }) }}
                        />
                      </div>
                    </label>

                    <label className="c-field">
                      <span>Mobile</span>
                      <div className="c-input-wrap">
                        <Phone size={15} />
                        <input
                          placeholder="+91 98765 43210"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </div>
                    </label>

                    <label className="c-field">
                      <span>Nearest lounge</span>
                      <div className="c-input-wrap">
                        <MapPin size={15} />
                        <select
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                        >
                          {BRANCHES.map((b) => <option key={b.city}>{b.city}</option>)}
                        </select>
                      </div>
                    </label>
                  </div>

                  <label className="c-field c-field--full">
                    <div className="c-field__row">
                      <span>Message</span>
                      <small>{form.msg.length}/500</small>
                    </div>
                    <div className="c-input-wrap c-input-wrap--area">
                      <MessageSquare size={15} />
                      <textarea
                        rows="4"
                        maxLength={500}
                        placeholder="Share your PNR, destination, travel dates or question..."
                        value={form.msg}
                        onChange={(e) => { setErr(''); setForm({ ...form, msg: e.target.value }) }}
                      />
                    </div>
                  </label>

                  <AnimatePresence>
                    {err && (
                      <motion.p
                        className="err c-err"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                      >
                        {err}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <motion.button
                    className="btn-primary concierge-submit"
                    type="submit"
                    disabled={sending}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {sending ? (
                      <>
                        <motion.span
                          className="send-plane"
                          animate={{ x: [0, 6, 0], y: [0, -3, 0] }}
                          transition={{ repeat: Infinity, duration: 0.6 }}
                        >
                          <Send size={15} />
                        </motion.span>
                        Dispatching to {form.city}...
                      </>
                    ) : (
                      <>
                        Send message <ArrowRight size={15} />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

const FAQ = [
  { cat: 'Booking', q: `How do I book a flight on ${COMPANY.brand}?`, a: 'On the homepage search panel, set From, To and travel dates, then tap Search. Filter by stops or airlines, pick a fare, add travellers & seats, and complete checkout to receive your PNR instantly.' },
  { cat: 'Booking', q: 'Can I book round-trip or multi-city flights?', a: 'Yes! Round-trip locks your outbound flight first and lets you select a matching return flight. Multi-city supports up to 4 custom legs.' },
  { cat: 'Booking', q: 'What travel services are included?', a: 'Flights, hotels, holiday packages, express visas, intercity buses, ocean cruises and airport cabs — all unified in one search panel.' },
  { cat: 'Booking', q: 'Are student, senior citizen and armed-forces fares available?', a: 'Yes! Select the Special Fare chip (Student, Senior Citizen, Armed Forces or Doctor & Nurse) right below the flight search bar for instant fare concessions.' },
  { cat: 'Payments', q: 'Which payment modes are supported?', a: 'UPI, Credit/Debit cards, Net Banking and Wallet. Because this is an interactive showcase, no real payment is ever charged.' },
  { cat: 'Payments', q: 'How do promo codes work?', a: 'Apply codes like SWADES, PARDES, ZEROFEE, STAY75, BUNDLE12 or VISA48 from the Offers section or directly on the Checkout Review step.' },
  { cat: 'Payments', q: 'Can I switch currencies while browsing?', a: 'Yes — use the currency selector in the top header to view live converted prices in INR, USD, EUR, GBP, AED or SGD across the entire site.' },
  { cat: 'Tickets', q: 'Where can I view or print my PNR?', a: 'Right after checkout you land on your printable e-ticket. Every booking is also saved in My Bookings on this device.' },
  { cat: 'Tickets', q: 'Can I pick my seat and meal during checkout?', a: 'Absolutely. During flight checkout, open the interactive cabin seat map to choose window, aisle or extra-legroom seats and add meal preferences.' },
  { cat: 'Cancellations', q: 'Can I cancel a confirmed booking?', a: 'Open My Bookings and click Cancel on any confirmed PNR. The ticket status updates immediately.' },
  { cat: 'Visas', q: 'How long does visa processing take?', a: 'Each Visa destination card displays stay validity, required documents and typical processing time (from 48-hour express UAE visas to 5–7 day tourist e-visas) before you apply.' },
]

export function FaqPage() {
  const [cat, setCat] = useState('All')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(0)
  const cats = ['All', ...new Set(FAQ.map((f) => f.cat))]
  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    return FAQ.filter((f) => (cat === 'All' || f.cat === cat) && (!q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)))
  }, [cat, query])

  return (
    <div className="info-page">
      <PageHero
        kicker="Help centre"
        title="Frequently Asked Questions"
        lead={`Clear answers about flights, promo codes, e-tickets, seat maps and visas on ${COMPANY.brand}.`}
        crumbs={['FAQs']}
      />
      <section className="section">
        <div className="container faq-wrap">
          <div className="c-input-wrap" style={{ marginBottom: 18, maxWidth: 460 }}>
            <Search size={16} />
            <input
              placeholder="Search questions (e.g. PNR, visa, SWADES, seat)..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setOpen(0) }}
            />
          </div>
          <div className="faq-cats">
            {cats.map((c) => (
              <button key={c} type="button" className={cat === c ? 'on' : ''} onClick={() => { setCat(c); setOpen(0) }}>{c}</button>
            ))}
          </div>
          <div className="faq-list">
            {items.length === 0 ? (
              <p className="meta" style={{ padding: '24px 0' }}>No matching questions found. Try another keyword or message our 24×7 concierge below.</p>
            ) : items.map((f, i) => (
              <article key={f.q} className={`faq-item ${open === i ? 'open' : ''}`}>
                <button type="button" onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>
                    <em>{f.cat}</em>
                    {f.q}
                  </span>
                  <ChevronDown size={18} className="faq-chev" />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            ))}
          </div>
          <div className="faq-help">
            <h3>Still need assistance?</h3>
            <p>Our 24×7 concierge chat sits in the corner of every page — or write directly to a city lounge.</p>
            <Link className="btn-primary" to="/contact">Branches & Contact <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const LEGAL = [
  {
    id: 'terms',
    label: 'Terms of use',
    blocks: [
      [`Using ${COMPANY.brand}`, `Browse, compare and test bookings as a guest or registered member on ${COMPANY.site} across all 7 travel verticals.`],
      ['Simulated PNRs & E-Tickets', 'Confirmed PNRs generated here are simulated demonstration tickets for showcase purposes and cannot be used for real airport boarding or immigration.'],
      ['Promo codes & concessions', 'Valid promo codes (SWADES, PARDES, ZEROFEE, STAY75, BUNDLE12, VISA48) and special fare concessions automatically recalculate the fare breakdown during checkout.'],
    ],
  },
  {
    id: 'privacy',
    label: 'Privacy policy',
    blocks: [
      ['Browser-only local storage', 'Account profiles, currency preferences, saved searches and demo bookings are stored strictly in your browser localStorage — never uploaded to third-party servers.'],
      ['Payment sandbox', 'UPI IDs, card numbers and wallet selections are validated on-page only and never transmitted or stored externally.'],
      ['One-click data control', 'You can clear your saved bookings or sign out at any time from My Bookings or your browser settings.'],
    ],
  },
  {
    id: 'cancellations',
    label: 'Cancellations & refunds',
    blocks: [
      ['Instant PNR cancellation', 'Cancel any confirmed flight, hotel, holiday, visa, bus, cruise or cab booking directly inside My Bookings with immediate status update.'],
      ['Transparent fare rules', 'Zero-convenience-fee offers and refundable fare tiers are clearly labelled before checkout so there are no surprises.'],
    ],
  },
  {
    id: 'disclaimer',
    label: 'Disclaimer',
    blocks: [
      ['Independent showcase', `${COMPANY.brand} is an independent travel experience platform showcase and is not affiliated with any airline, hotel chain, or GDS.`],
      ['Live travel verification', 'Always verify live schedules, baggage allowances, transit rules and visa requirements with official carriers and embassies before actual travel.'],
    ],
  },
]

export function LegalPage() {
  const [tab, setTab] = useState('terms')
  const current = LEGAL.find((t) => t.id === tab)
  return (
    <div className="info-page">
      <PageHero kicker="Policies & Trust" title="Legal & Privacy" lead="Plain-language terms, zero-tracking local privacy, and transparent cancellation rules." crumbs={['Legal']} />
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container grid-3">
          {[
            ['Zero external tracking', 'All preferences, profiles and bookings remain 100% local in your browser.'],
            ['Safe payment sandbox', 'Interactive UPI, card and wallet checkout validates locally with zero real charges.'],
            ['Instant cancellation', 'Manage or cancel any confirmed PNR in one click inside My Bookings.'],
          ].map(([title, desc]) => (
            <article key={title} className="value-card">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--emerald)', fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>
                <ShieldCheck size={16} /> Verified Policy
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container legal-layout">
          <aside className="legal-nav">
            {LEGAL.map((t) => (
              <button key={t.id} type="button" className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>{t.label}</button>
            ))}
            <Link to="/faq">Read FAQs</Link>
            <Link to="/about">About us</Link>
            <Link to="/contact">Branches & Contact</Link>
          </aside>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="legal-doc"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <h2 style={{ textAlign: 'left', marginBottom: 16 }}>{current.label}</h2>
              {current.blocks.map(([h, p]) => (
                <article key={h} className="legal-block">
                  <h3>{h}</h3>
                  <p>{p}</p>
                </article>
              ))}
              <p className="meta" style={{ marginTop: 18 }}>
                Updated {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · {COMPANY.brand} · {COMPANY.phone} · {COMPANY.email}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  )
}
