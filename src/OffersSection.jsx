import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Ticket } from 'lucide-react'
import { OFFERS } from './data'
import { useApp } from './store'
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives'

const FILTERS = [
  { id: 'all', label: 'All offers' },
  { id: 'flight', label: 'Flights' },
  { id: 'hotel', label: 'Stays' },
  { id: 'extras', label: 'Bundles & Visa' },
]

const TYPE_LABEL = {
  flight: 'Flight deal',
  hotel: 'Stay deal',
  holiday: 'Holiday pack',
  visa: 'Priority visa',
}

export default function OffersSection({
  kicker = 'Exclusive savings',
  lead = 'Daily flight drops, boutique hotel markdowns and curated holiday bundles. Tap any code to apply it instantly at checkout.',
  className = '',
}) {
  const { applyCoupon, coupon } = useApp()
  const [filter, setFilter] = useState('all')

  const visibleOffers = OFFERS.filter((o) => {
    if (filter === 'all') return true
    if (filter === 'extras') return o.type === 'holiday' || o.type === 'visa'
    return o.type === filter
  })

  return (
    <section className={`section offers-stage ${className}`.trim()}>
      <div className="container offers-stage__content">
        <Reveal>
          <div className="offers-head">
            <div className="offers-head__copy">
              <span className="sec-kicker">
                <Ticket size={13} /> {kicker}
              </span>
              <h2>Handpicked <b>offers</b></h2>
              <p className="lead">{lead}</p>
            </div>
            <div className="offers-filters" role="tablist" aria-label="Filter offers">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  className={`offers-filter ${filter === f.id ? 'active' : ''}`}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <StaggerGrid key={filter} className="offer-row">
          {visibleOffers.map((o) => {
            const applied = coupon?.code === o.code
            return (
              <StaggerItem key={o.id}>
                <motion.article
                  className={`offer-card ${applied ? 'offer-card--applied' : ''}`}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                >
                  <span className="offer-card__accent" style={{ background: o.gradient }} aria-hidden="true" />
                  <div className="offer-card__main">
                    <div className="offer-card__meta">
                      <span className="offer-badge">{o.badge}</span>
                      <span className="offer-type">{TYPE_LABEL[o.type] || o.type}</span>
                    </div>
                    <h3>{o.title}</h3>
                    <p>{o.subtitle}</p>
                  </div>
                  <div className="offer-card__stub">
                    <span className="offer-stub__label">Promo code</span>
                    <strong className="offer-stub__code">{o.code}</strong>
                    <button
                      type="button"
                      className={`code-chip ${applied ? 'applied' : ''}`}
                      onClick={() => applyCoupon(o.code)}
                    >
                      {applied ? <><Check size={14} /> Applied</> : 'Tap to apply'}
                    </button>
                  </div>
                </motion.article>
              </StaggerItem>
            )
          })}
        </StaggerGrid>
      </div>
    </section>
  )
}
