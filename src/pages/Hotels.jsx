import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Star, MapPin, ArrowRight, CheckCircle2, SlidersHorizontal } from 'lucide-react'
import SearchPanel from '../SearchPanel'
import AuroraSky from '../AuroraSky'
import { useApp } from '../store'
import { generateHotels, money, nightsBetween, todayISO, addDays } from '../utils'
import { Reveal } from '../MotionPrimitives'

const FEATURED_CITIES = [
  { name: 'Dubai', tag: 'Luxury Towers', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80' },
  { name: 'Goa', tag: 'Beach Resorts', img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80' },
  { name: 'Jaipur', tag: 'Heritage Havelis', img: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80' },
  { name: 'Singapore', tag: 'Skyline Suites', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80' },
]

export function HotelsHome() {
  const { setSearch, search } = useApp()
  const nav = useNavigate()
  useEffect(() => { setSearch({ product: 'hotels' }) }, [])

  const openCity = (city) => {
    setSearch({ product: 'hotels', hotelCity: city })
    nav(`/hotels/results?city=${encodeURIComponent(city)}&in=${search.checkIn}&out=${search.checkOut}&rooms=${search.rooms}&guests=${search.guests}`)
  }

  return (
    <>
      <section className="hero">
        <AuroraSky variant="hero" />
        <div className="container-wide hero-inner">
          <div className="hero-headline">
            <h1>Boutique stays & <em>curated resorts</em></h1>
          </div>
          <SearchPanel />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="sec-kicker">Handpicked stays</span>
            <h2>Stay anywhere, <b>pay less</b></h2>
            <p className="lead">Use code <b>STAY75</b> at checkout for instant savings. Pick a city below or search above.</p>
          </Reveal>
          <div className="pack-row">
            {FEATURED_CITIES.map((c) => (
              <motion.button
                key={c.name}
                type="button"
                className="pack"
                style={{ textAlign: 'left' }}
                whileHover={{ y: -5 }}
                onClick={() => openCity(c.name)}
              >
                <div className="pack-img">
                  <img src={c.img} alt={c.name} />
                  <span className="tag">{c.tag}</span>
                </div>
                <div className="body">
                  <h3>{c.name}</h3>
                  <p>Explore top-rated stays</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function HotelResults() {
  const [params] = useSearchParams()
  const { currency, startCheckout, search } = useApp()
  const nav = useNavigate()
  const city = params.get('city') || search.hotelCity
  const checkIn = params.get('in') || search.checkIn
  const checkOut = params.get('out') || search.checkOut
  const nights = nightsBetween(checkIn, checkOut)
  const [sort, setSort] = useState('price')
  const [stars, setStars] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 450)
    return () => clearTimeout(t)
  }, [city, checkIn])

  const hotels = useMemo(() => generateHotels({ city, checkIn, nights }), [city, checkIn, nights])
  const shown = hotels
    .filter((h) => (stars ? h.stars >= stars : true))
    .sort((a, b) => (sort === 'price' ? a.price - b.price : Number(b.rating) - Number(a.rating)))

  return (
    <div className="results-shell">
      <div className="page-head">
        <div className="container"><SearchPanel compact /></div>
      </div>
      <div className="container results-layout">
        <aside className="filters">
          <h3><SlidersHorizontal size={16} /> Filter stays</h3>
          <h4>Star rating</h4>
          <div className="filter-list">
            {[0, 3, 4, 5].map((n) => (
              <label key={n}>
                <input type="radio" name="stars" checked={stars === n} onChange={() => setStars(n)} />
                {n === 0 ? 'Any rating' : `${n}★ & above`}
              </label>
            ))}
          </div>
        </aside>

        <section>
          <div className="results-title-bar">
            <div>
              <h2>Stays in {city} · {nights} night{nights > 1 ? 's' : ''}</h2>
              <p className="results-sub">{checkIn} → {checkOut}</p>
            </div>
            <span className="results-count">{shown.length} properties</span>
          </div>

          <div className="sortbar">
            <button type="button" className={sort === 'price' ? 'on' : ''} onClick={() => setSort('price')}>Lowest price</button>
            <button type="button" className={sort === 'rating' ? 'on' : ''} onClick={() => setSort('rating')}>Top guest rating</button>
          </div>

          {loading && [1, 2, 3].map((i) => <div key={i} className="skeleton" />)}

          {!loading && shown.map((h, idx) => (
            <motion.article
              key={h.id}
              className="hotel-card"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
            >
              <img src={h.img} alt={h.name} className="hotel-card__img" />
              <div className="hotel-card__body">
                <span className="hotel-stars">{'★'.repeat(h.stars)}</span>
                <h3>{h.name}</h3>
                <p className="meta"><MapPin size={13} /> {h.area} · <b>{h.rating}/5</b> ({h.reviews} reviews)</p>
                <div className="amenity-pills">
                  {h.amenities.map((a) => <span key={a}>{a}</span>)}
                </div>
                <Link className="inline-link" to={`/hotels/${h.id}?city=${encodeURIComponent(city)}&in=${checkIn}&out=${checkOut}`}>
                  View rooms & amenities <ArrowRight size={14} />
                </Link>
              </div>
              <div className="fare">
                <div className="amt">{money(h.price, currency)}</div>
                <div className="meta">total · {nights} night{nights > 1 ? 's' : ''}</div>
                <button
                  className="btn-primary fare-btn"
                  type="button"
                  onClick={() => {
                    startCheckout({
                      type: 'hotel',
                      title: h.name,
                      subtitle: `${city} · ${checkIn} → ${checkOut}`,
                      base: h.price,
                      hotel: h,
                      pax: { adults: search.guests || 2, children: 0, infants: 0 },
                    })
                    nav('/book/review')
                  }}
                >
                  Book <ArrowRight size={15} />
                </button>
              </div>
            </motion.article>
          ))}
        </section>
      </div>
    </div>
  )
}

export function HotelDetails() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const { currency, startCheckout } = useApp()
  const nav = useNavigate()
  const city = params.get('city') || 'Dubai'
  const checkIn = params.get('in') || addDays(todayISO(), 12)
  const checkOut = params.get('out') || addDays(todayISO(), 16)
  const nights = nightsBetween(checkIn, checkOut)
  const all = generateHotels({ city, checkIn, nights })
  const hotel = all.find((h) => h.id === id) || all[0]

  if (!hotel) return <div className="container empty">Hotel not found</div>

  return (
    <div className="container detail-page">
      <div className="detail-hero-img">
        <img src={hotel.img} alt={hotel.name} />
      </div>
      <div className="detail-head">
        <div>
          <span className="tag">{hotel.stars}★ Property</span>
          <h1>{hotel.name}</h1>
          <p className="meta"><MapPin size={14} /> {hotel.area}, {city} · <Star size={14} fill="currentColor" /> {hotel.rating}/5 ({hotel.reviews} reviews)</p>
        </div>
      </div>
      <div className="amenity-pills" style={{ margin: '14px 0 22px' }}>
        {hotel.amenities.map((a) => <span key={a}><CheckCircle2 size={13} /> {a}</span>)}
      </div>
      <div className="card detail-book-card">
        <div>
          <h3>Signature Deluxe Room</h3>
          <p className="meta">Free cancellation up to 24 hours before check-in · {nights} night{nights > 1 ? 's' : ''} ({checkIn} → {checkOut})</p>
        </div>
        <div className="detail-book-right">
          <div className="amt">{money(hotel.price, currency)}</div>
          <button
            className="btn-primary"
            type="button"
            onClick={() => {
              startCheckout({
                type: 'hotel',
                title: hotel.name,
                subtitle: `${city} · ${checkIn} → ${checkOut}`,
                base: hotel.price,
                hotel,
                pax: { adults: 2, children: 0, infants: 0 },
              })
              nav('/book/review')
            }}
          >
            Book this stay <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
