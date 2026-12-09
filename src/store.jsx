import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { COUNTRIES, OFFERS } from './data'
import { todayISO, addDays } from './utils'

const KEY = 'safarvibe-store-v1'

const defaultSearch = {
  product: 'flights',
  trip: 'oneway',
  from: 'DEL',
  to: 'BOM',
  depart: addDays(todayISO(), 7),
  returnDate: addDays(todayISO(), 14),
  adults: 1,
  children: 0,
  infants: 0,
  cabin: 'economy',
  special: 'regular',
  nonstop: false,
  legs: [
    { from: 'DEL', to: 'BOM', depart: addDays(todayISO(), 7) },
    { from: 'BOM', to: 'GOI', depart: addDays(todayISO(), 10) },
  ],
  hotelCity: 'Dubai',
  checkIn: addDays(todayISO(), 12),
  checkOut: addDays(todayISO(), 16),
  rooms: 1,
  guests: 2,
  visaCountry: 'dubai',
  holidayId: '',
  holidayCity: 'Dubai',
  busFrom: 'Mumbai',
  busTo: 'Goa',
  busDate: addDays(todayISO(), 3),
  cabPickup: 'Mumbai Airport (BOM)',
  cabDrop: 'Bandra West',
  cabDate: addDays(todayISO(), 1),
  cabTime: '10:30',
  cabType: 'sedan',
  cruiseFrom: 'Mumbai',
  cruiseStyle: 'Ocean & coastal',
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const saved = load()
  const [user, setUser] = useState(saved.user || null)
  const [users, setUsers] = useState(saved.users || [])
  const [country, setCountry] = useState(saved.country || COUNTRIES[0])
  const [currency, setCurrency] = useState(saved.currency || 'INR')
  const [search, setSearch] = useState({ ...defaultSearch, ...(saved.search || {}) })
  const [bookings, setBookings] = useState(saved.bookings || [])
  const [checkout, setCheckout] = useState(saved.checkout || null)
  const [coupon, setCoupon] = useState(saved.coupon || null)
  const [toast, setToast] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({ user, users, country, currency, search, bookings, checkout, coupon }),
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [user, users, country, currency, search, bookings, checkout, coupon])

  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setToast(''), 3000)
    return () => clearTimeout(t)
  }, [toast])

  const api = useMemo(
    () => ({
      user,
      users,
      country,
      currency,
      search,
      bookings,
      checkout,
      coupon,
      toast,
      setSearch: (patch) => setSearch((s) => ({ ...s, ...patch })),
      setCountry: (c) => {
        if (!c) return
        setCountry(c)
        setCurrency(c.currency)
      },
      setCurrency,
      notify: setToast,
      applyCoupon: (code) => {
        const found = OFFERS.find((o) => o.code.toLowerCase() === String(code || '').trim().toLowerCase())
        if (!found) {
          setToast('Invalid coupon code — try SWADES, PARDES, or STAY75')
          return false
        }
        setCoupon(found)
        setToast(`Applied ${found.code} — extra savings unlocked!`)
        return true
      },
      clearCoupon: () => {
        setCoupon(null)
        setToast('Coupon removed')
      },
      register: ({ name, email, phone, password }) => {
        if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
          setToast('Account already exists. Please login.')
          return false
        }
        const next = { id: `u-${Date.now()}`, name: name.trim(), email: email.trim(), phone: phone.trim(), password }
        setUsers((list) => [...list, next])
        setUser({ id: next.id, name: next.name, email: next.email, phone: next.phone })
        setToast(`Welcome aboard, ${next.name.split(' ')[0]}!`)
        return true
      },
      login: ({ email, password }) => {
        const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password)
        if (!found) {
          setToast('Incorrect email or password')
          return false
        }
        setUser({ id: found.id, name: found.name, email: found.email, phone: found.phone })
        setToast(`Welcome back, ${found.name.split(' ')[0]}`)
        return true
      },
      logout: () => {
        setUser(null)
        setToast('You have been logged out')
      },
      startCheckout: (payload) => setCheckout(payload),
      clearCheckout: () => setCheckout(null),
      saveBooking: (booking) => {
        setBookings((list) => [booking, ...list])
        return booking
      },
      cancelBooking: (id) => {
        setBookings((list) => list.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)))
        setToast('Booking cancelled')
      },
    }),
    [user, users, country, currency, search, bookings, checkout, coupon, toast],
  )

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
