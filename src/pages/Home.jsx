import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Zap,
  Ticket,
  Radio,
  Gem,
  ArrowRight,
  Sparkles,
  Check,
  Star,
  Plane,
  ShieldCheck,
  Clock,
} from 'lucide-react'
import ExtraBar from '../ExtraBar'
import SearchPanel from '../SearchPanel'
import AuroraSky from '../AuroraSky'
import { HOLIDAYS, OFFERS, COMPANY } from '../data'
import { money } from '../utils'
import { useApp } from '../store'
import { Reveal, StaggerGrid, StaggerItem } from '../MotionPrimitives'

const DEST = [
  { title: 'Dubai', country: 'UAE', price: 'from ₹12,499', img: 'https://img.magnific.com/premium-photo/metro-railway-glass-skyscrapers-dubai-traffic-street-dubai-museum-future-dubai-cityscape-skyline-urban-background_1045819-891.jpg?semt=ais_hybrid&w=740&q=80', to: 'DXB', span: 'big' },
  { title: 'Mumbai', country: 'India', price: 'from ₹3,499', img: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=900&q=80', to: 'BOM' },
  { title: 'Goa', country: 'India', price: 'from ₹3,199', img: 'https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=900&q=80', to: 'GOI' },
  { title: 'New Delhi', country: 'India', price: 'from ₹2,999', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80', to: 'DEL', from: 'BOM' },
  { title: 'Jaipur', country: 'India', price: 'from ₹2,499', img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80', to: 'JAI' },
  { title: 'Bengaluru', country: 'India', price: 'from ₹3,899', img: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80', to: 'BLR' },
  { title: 'Kerala', country: 'India', price: 'from ₹4,499', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80', to: 'COK' },
  { title: 'Lucknow', country: 'India', price: 'from ₹2,699', img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80', to: 'LKO', span: 'big' },
  { title: 'Singapore', country: 'Singapore', price: 'from ₹18,999', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80', to: 'SIN' },
  { title: 'Paris', country: 'France', price: 'from ₹42,999', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80', to: 'CDG' },
]

const WHY_ITEMS = [
  { Icon: Zap, title: 'Instant booking', desc: 'Live fare comparisons across 400+ airlines and 2,000+ stays with instant e-tickets.' },
  { Icon: Ticket, title: 'Effortless trips', desc: 'View PNRs, download boarding passes, pick seats or cancel from My Bookings.' },
  { Icon: Radio, title: 'Live updates', desc: 'Smart fare alerts, itinerary sync and 24×7 human travel concierge on every page.' },
  { Icon: Gem, title: 'Curated deals', desc: 'Weekly coupon calendar plus student, senior citizen and armed-forces concessions.' },
]

export default function Home() {
  const { currency, setSearch, applyCoupon, coupon, search } = useApp()
  const nav = useNavigate()

  const fly = (code, fromCode = 'DEL') => {
    const origin = code === fromCode ? 'BOM' : fromCode
    setSearch({ product: 'flights', from: origin, to: code, trip: 'oneway' })
    nav(`/flights?from=${origin}&to=${code}&depart=${search.depart}&trip=oneway&adults=1&cabin=economy`)
  }

  return (
    <>
      <section className="hero hero--home">
        <AuroraSky variant="hero" />
        <div className="container-wide hero-inner">
          <motion.div
            className="hero-headline hero-headline--split"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-headline__left">
              <span className="hero-eyebrow">
                <Sparkles size={13} /> TRAVELvibZ Concierge · 400+ global airlines
              </span>
              <h1>
                Where will your next <em>horizon</em> take you?
              </h1>
            </div>
            <div className="hero-headline__badges">
              <span><b>400+</b> Airlines</span>
              <span><b>Instant</b> E-Ticket</span>
              <span><b>24×7</b> Live Desk</span>
            </div>
          </motion.div>

          <SearchPanel />

          <motion.div
            className="hero-gap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-gap__head">
              <p className="hero-gap__kicker">Trending escapes from Delhi</p>
              <span className="hero-gap__live"><i /> Live fares today</span>
            </div>
            <div className="hero-gap__routes">
              {DEST.slice(0, 4).map((d) => (
                <motion.button
                  key={d.title}
                  type="button"
                  className="hero-route"
                  onClick={() => fly(d.to)}
                  whileHover={{ y: -4, scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <img src={d.img} alt={d.title} />
                  <div>
                    <small>DEL → {d.to}</small>
                    <b>{d.title}</b>
                    <span>{d.price}</span>
                  </div>
                </motion.button>
              ))}
            </div>
            <div className="hero-gap__trust">
              <span><Plane size={14} /> 400+ airlines</span>
              <span><Clock size={14} /> 24×7 {COMPANY.brand} desk</span>
              <span><ShieldCheck size={14} /> Instant e-tickets</span>
              <span><Star size={14} fill="currentColor" /> 4.8 traveller rating</span>
            </div>
          </motion.div>

          <ExtraBar />
        </div>
      </section>

      <section className="section offers-stage">
        <AuroraSky variant="stage" />
        <div className="container offers-stage__content">
          <Reveal>
            <span className="sec-kicker light">Exclusive savings</span>
            <h2>Handpicked <b>offers</b></h2>
            <p className="lead">Daily flight drops, boutique hotel markdowns and curated holiday bundles. Tap any code to apply it instantly at checkout.</p>
          </Reveal>
          <StaggerGrid className="offer-row">
            {OFFERS.map((o) => {
              const applied = coupon?.code === o.code
              return (
                <StaggerItem key={o.id}>
                  <motion.article
                    className="offer-card"
                    style={{ background: o.gradient }}
                    whileHover={{ y: -6, scale: 1.015 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  >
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

      <section className="section section--tinted">
        <div className="container">
          <Reveal>
            <span className="sec-kicker">Explore the map</span>
            <h2>Popular <b>destinations</b></h2>
            <p className="lead">One tap to compare fares from New Delhi. Switch your origin city anytime in the search bar.</p>
          </Reveal>
          <StaggerGrid className="dest-grid">
            {DEST.map((d) => (
              <StaggerItem key={d.title} className={d.span === 'big' ? 'dest-wrap big' : 'dest-wrap'}>
                <figure className={`dest ${d.span === 'big' ? 'big' : ''}`}>
                  <img src={d.img} alt={d.title} />
                  <figcaption>
                    <span className="dest-country">{d.country}</span>
                    <h3>{d.title}</h3>
                    <span className="dest-price">{d.price}</span>
                    <div>
                      <button type="button" className="btn-primary dest-btn" onClick={() => fly(d.to, d.from)}>
                        Search flights <ArrowRight size={14} />
                      </button>
                    </div>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head-row">
              <div>
                <span className="sec-kicker">Curated getaways</span>
                <h2 style={{ textAlign: 'left' }}>Holiday <b>packages</b></h2>
              </div>
              <Link className="view-all" to="/holidays">
                View all packages <ArrowRight size={15} />
              </Link>
            </div>
            <p className="lead" style={{ textAlign: 'left', margin: '6px 0 28px' }}>
              Flights, boutique stays and local experiences bundled — leave the logistics to our travel designers.
            </p>
          </Reveal>
          <StaggerGrid className="pack-row">
            {HOLIDAYS.slice(0, 4).map((h) => (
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
                    <div className="price">
                      {money(h.price, currency)} <small>/ person</small>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="section why-stage">
        <AuroraSky variant="stage" />
        <div className="container why-stage__content">
          <Reveal>
            <span className="sec-kicker light">Built for travellers</span>
            <h2>Why fly with <b>{COMPANY.brand}</b></h2>
            <p className="lead">Faster comparisons, transparent fares and a dedicated concierge that stays with you long after the PNR is issued.</p>
          </Reveal>
          <StaggerGrid className="why">
            {WHY_ITEMS.map(({ Icon, title, desc }) => (
              <StaggerItem key={title}>
                <article className="why-card">
                  <span className="why-ico"><Icon size={22} /></span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  )
}
