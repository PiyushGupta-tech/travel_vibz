import { AIRPORTS, AIRLINES, RATES, HOTEL_NAMES, HOTEL_AMENITIES, BUS_OPERATORS } from './data'

const DOMESTIC_CARRIERS = ['6E', 'AI', 'UK', 'QP', 'SG']
const GULF = ['EK', 'QR', 'EY', 'FZ', 'SV', 'WY', 'AI', '6E']
const ASIA = ['AI', 'SQ', 'TG', 'MH', 'UL', '6E', 'UK']
const LONGHAUL = ['AI', 'EK', 'QR', 'LH', 'BA', 'AF', 'TK', 'SQ', 'UA', 'AA', 'KL', 'QF']
const GULF_CITIES = ['DXB', 'AUH', 'SHJ', 'DOH', 'MCT', 'KWI', 'BAH', 'RUH', 'JED']
const ASIA_CITIES = ['SIN', 'BKK', 'KUL', 'CMB', 'KTM', 'DAC', 'MLE', 'HKG', 'NRT', 'ICN']

export function seedRng(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return () => {
    h += 0x6d2b79f5
    let t = Math.imul(h ^ (h >>> 15), 1 | h)
    t = Math.imul(t ^ (t >>> 7), 61 | t) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function airportByCode(code) {
  return AIRPORTS.find((a) => a.code === code)
}

export function searchAirports(q) {
  const s = (q || '').trim().toLowerCase()
  if (!s) return AIRPORTS.slice(0, 10)
  return AIRPORTS.filter(
    (a) =>
      a.code.toLowerCase().includes(s) ||
      a.city.toLowerCase().includes(s) ||
      a.name.toLowerCase().includes(s) ||
      a.country.toLowerCase().includes(s),
  ).slice(0, 12)
}

function haversine(a, b) {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(x)))
}

export function formatINR(n) {
  return Math.round(n).toLocaleString('en-IN')
}

export function convert(inr, currency) {
  const rate = RATES[currency] || 1
  return inr * rate
}

export function money(inr, currency) {
  const symbols = { INR: '₹', AED: 'AED ', USD: '$', GBP: '£', SAR: 'SAR ', QAR: 'QAR ' }
  const value = convert(inr, currency)
  const digits = currency === 'INR' ? 0 : 2
  return `${symbols[currency] || ''}${value.toLocaleString('en-IN', { maximumFractionDigits: digits, minimumFractionDigits: digits })}`
}

export function pad(n) {
  return String(n).padStart(2, '0')
}

export function parseISODate(iso) {
  if (!iso || typeof iso !== 'string') return new Date()
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function toISODate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function addDays(iso, days) {
  const d = parseISODate(iso)
  d.setDate(d.getDate() + days)
  return toISODate(d)
}

export function todayISO() {
  return toISODate(new Date())
}

export function prettyDate(iso) {
  if (!iso) return 'Select'
  const d = parseISODate(iso)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function weekday(iso) {
  if (!iso) return ''
  return parseISODate(iso).toLocaleDateString('en-IN', { weekday: 'short' })
}

export function minutesToHm(mins) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${h}h ${pad(m)}m`
}

export function routeMeta(from, to) {
  const origin = airportByCode(from)
  const dest = airportByCode(to)
  if (!origin || !dest || origin.code === dest.code) return null
  const km = Math.round(haversine(origin, dest))
  const mins = Math.round((km / 780) * 60 + 35)
  return {
    km,
    mins,
    duration: minutesToHm(mins),
    domestic: origin.country === dest.country,
    fromCountry: origin.country,
    toCountry: dest.country,
  }
}

export function cabinLabel(cabin) {
  return ({ economy: 'Economy', premium: 'Premium Economy', business: 'Business', first: 'First Class' }[cabin] || 'Economy')
}

export function paxHeadline(t) {
  const parts = []
  if (t.adults) parts.push(`${t.adults} Adult${t.adults > 1 ? 's' : ''}`)
  if (t.children) parts.push(`${t.children} Child${t.children === 1 ? '' : 'ren'}`)
  if (t.infants) parts.push(`${t.infants} Infant${t.infants > 1 ? 's' : ''}`)
  return parts.join(', ') || '1 Adult'
}

export function addMinutes(isoDate, minutes) {
  const [h, m] = [Math.floor(minutes / 60) % 24, minutes % 60]
  const dayAdd = Math.floor(minutes / (24 * 60))
  const date = addDays(isoDate, dayAdd)
  return { date, time: `${pad(h)}:${pad(m)}` }
}

function carriersFor(from, to) {
  const intl = from.country !== 'India' || to.country !== 'India'
  if (!intl) return DOMESTIC_CARRIERS
  if (GULF_CITIES.includes(from.code) || GULF_CITIES.includes(to.code)) return GULF
  if (ASIA_CITIES.includes(from.code) || ASIA_CITIES.includes(to.code)) return ASIA
  return LONGHAUL
}

function cabinMult(cabin) {
  if (cabin === 'premium') return 1.6
  if (cabin === 'business') return 2.8
  if (cabin === 'first') return 4.4
  return 1
}

export function generateFlights({ from, to, date, cabin = 'economy', special = 'regular' }) {
  const origin = airportByCode(from)
  const dest = airportByCode(to)
  if (!origin || !dest || origin.code === dest.code) return []
  const rng = seedRng(`${from}-${to}-${date}-${cabin}-${special}`)
  const km = haversine(origin, dest)
  const carriers = carriersFor(origin, dest)
  const count = 8 + Math.floor(rng() * 5)
  const flights = []
  for (let i = 0; i < count; i += 1) {
    const code = carriers[Math.floor(rng() * carriers.length)]
    const airline = AIRLINES[code]
    const stops = km < 900 ? 0 : rng() > 0.55 ? 0 : rng() > 0.5 ? 1 : 2
    const cruise = 780
    const duration = Math.round((km / cruise) * 60 + 35 + stops * 70 + rng() * 25)
    const depMin = Math.floor(rng() * 20) * 60 + Math.floor(rng() * 12) * 5
    const dep = addMinutes(date, depMin)
    const arrTotal = depMin + duration
    const arr = addMinutes(date, arrTotal)
    const base = 1800 + km * (origin.country === dest.country ? 3.1 : 4.6)
    let price = Math.round((base * (0.72 + rng() * 0.7) + stops * 900) * cabinMult(cabin))
    if (special === 'student') price = Math.round(price * 0.92)
    if (special === 'senior') price = Math.round(price * 0.9)
    if (special === 'armed') price = Math.round(price * 0.88)
    const fn = `${code}-${100 + Math.floor(rng() * 800)}`
    const via = stops
      ? stops === 1
        ? km > 2500
          ? 'DXB'
          : 'BOM'
        : ['BOM', 'DOH']
      : []
    flights.push({
      id: `${fn}-${date}-${i}`,
      airline: code,
      airlineName: airline.name,
      color: airline.color,
      number: fn,
      from,
      to,
      fromCity: origin.city,
      toCity: dest.city,
      date,
      depTime: dep.time,
      arrTime: arr.time,
      arrDate: arr.date,
      duration,
      stops,
      via,
      price,
      cabin,
      refundable: rng() > 0.45,
      seats: 2 + Math.floor(rng() * 9),
      baggage: cabin === 'economy' ? '15 kg' : '30 kg',
      cabinBag: '7 kg',
      aircraft: km > 3000 ? 'Boeing 787 Dreamliner' : km > 1200 ? 'Airbus A320neo' : 'ATR 72 / A320',
      fareType: rng() > 0.5 ? 'Saver' : 'Flexi',
    })
  }
  return flights.sort((a, b) => a.price - b.price)
}

export function generateHotels({ city, checkIn, nights = 1 }) {
  const rng = seedRng(`hotel-${city}-${checkIn}-${nights}`)
  const count = 10
  const photos = [
    '1566073771259-6a8506099945',
    '1551882547-ff40c63fe5fa',
    '1564501049412-61c2a3083791',
    '1582719478250-c89cae4dc85b',
    '1445019980597-93fa8acb246c',
    '1571896349842-33c89424de2d',
    '1542314831-068cd1dbfeeb',
    '1520250497591-112f2f40a3f4',
    '1496417263034-38ec4f0b665a',
    '1568084680786-a84f91d1153c',
  ]
  const hotels = []
  for (let i = 0; i < count; i += 1) {
    const name = HOTEL_NAMES[i % HOTEL_NAMES.length]
    const stars = 3 + Math.floor(rng() * 3)
    const price = Math.round((2200 + stars * 1800 + rng() * 4000) * nights)
    hotels.push({
      id: `htl-${city}-${i}`,
      name: `${name} ${city}`,
      city,
      stars,
      rating: (3.8 + rng() * 1.2).toFixed(1),
      reviews: 120 + Math.floor(rng() * 2400),
      price,
      nights,
      amenities: HOTEL_AMENITIES.filter(() => rng() > 0.45).slice(0, 6),
      area: ['City Centre', 'Airport Road', 'Waterfront', 'Old Town', 'Business District'][Math.floor(rng() * 5)],
      img: `https://images.unsplash.com/photo-${photos[i]}?auto=format&fit=crop&w=1200&q=80`,
    })
  }
  return hotels.sort((a, b) => a.price - b.price)
}

export function generateBuses({ from, to, date }) {
  const safeDate = date || todayISO()
  const rng = seedRng(`bus-${from}-${to}-${safeDate}`)
  return Array.from({ length: 8 }, (_, i) => {
    const depMin = 18 * 60 + i * 70 + Math.floor(rng() * 40)
    const duration = 360 + Math.floor(rng() * 300)
    const dep = addMinutes(safeDate, depMin)
    const arr = addMinutes(safeDate, depMin + duration)
    return {
      id: `bus-${i}-${safeDate}`,
      operator: BUS_OPERATORS[i % BUS_OPERATORS.length],
      type: rng() > 0.4 ? 'AC Sleeper' : 'Volvo Multi-Axle',
      from,
      to,
      date: safeDate,
      depTime: dep.time,
      arrTime: arr.time,
      arrDate: arr.date,
      duration,
      price: 650 + Math.floor(rng() * 1400),
      seats: 8 + Math.floor(rng() * 20),
      rating: (3.9 + rng()).toFixed(1),
    }
  })
}

export function makePnr() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let s = 'SV'
  for (let i = 0; i < 6; i += 1) s += chars[Math.floor(Math.random() * chars.length)]
  return s
}

export function travellerLabel(t) {
  return `${paxHeadline(t)} · ${cabinLabel(t.cabin)}`
}

export function nightsBetween(a, b) {
  const ms = parseISODate(b) - parseISODate(a)
  return Math.max(1, Math.round(ms / 86400000))
}

export function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

export function isPhone(v) {
  return /^[6-9]\d{9}$/.test(v)
}

export function isUpi(v) {
  return /^[\w.-]{2,}@[a-z]{2,}$/i.test(v)
}

export function cardOk(num) {
  return /^\d{16}$/.test((num || '').replace(/\s/g, ''))
}
