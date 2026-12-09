import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Plane,
  Building2,
  FileCheck2,
  Palmtree,
  Bus,
  Ship,
  CarFront,
  Sparkles,
  Menu,
  X,
  User,
  Ticket,
  LogOut,
} from 'lucide-react'
import { COMPANY, COUNTRIES } from './data'
import { useApp } from './store'

const PRODUCTS = [
  { id: 'flights', label: 'Flights', to: '/', Icon: Plane },
  { id: 'hotels', label: 'Hotels', to: '/hotels', Icon: Building2 },
  { id: 'visa', label: 'Visa', to: '/visa', Icon: FileCheck2 },
  { id: 'holidays', label: 'Holidays', to: '/holidays', Icon: Palmtree },
  { id: 'bus', label: 'Bus', to: '/bus', Icon: Bus },
  { id: 'cruise', label: 'Cruise', to: '/cruise', Icon: Ship },
  { id: 'cabs', label: 'Cabs', to: '/cabs', Icon: CarFront },
]

export function Logo({ light = false }) {
  const { setSearch } = useApp()
  const handleHomeClick = () => {
    setSearch({ product: 'flights' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <NavLink
      to="/"
      end
      onClick={handleHomeClick}
      className={`brand-logo ${light ? 'brand-logo--light' : ''}`}
      aria-label={`${COMPANY.brand} home`}
    >
      <span className="brand-logo__mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none">
          <defs>
            <linearGradient id="svLogoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7c2d12" />
              <stop offset="48%" stopColor="#c2410c" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="svContrail" x1="6" y1="32" x2="26" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef3c7" stopOpacity="0" />
              <stop offset="100%" stopColor="#fef3c7" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="12" fill="url(#svLogoGrad)" />
          <rect x="1" y="1" width="38" height="38" rx="11" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          {/* Sweeping contrail arc */}
          <path d="M7.5 30.5C12.5 28.5 17 25 21 20.5" stroke="url(#svContrail)" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 3.5" />
          {/* Sleek swept-wing jet taking off */}
          <path
            d="M31.2 9.2c.8.8.4 2.3-.9 3.6l-4.5 4.5 2.4 11.4-2.1 2.1-4.3-8.3-4.6 4.6.6 3.5-1.7 1.7-2.4-4.2-4.2-2.4 1.7-1.7 3.5.6 4.6-4.6-8.3-4.3 2.1-2.1 11.4 2.4 4.5-4.5c1.3-1.3 2.8-1.7 3.6-.9Z"
            fill="#ffffff"
          />
        </svg>
      </span>
      <span className="brand-logo__text">
        <strong>
          TRAVEL<em>vibZ</em>
        </strong>
        <small>{COMPANY.tagline}</small>
      </span>
    </NavLink>
  )
}

export default function Header() {
  const { user, country, setCountry, currency, setCurrency, search, setSearch, logout } = useApp()
  const loc = useLocation()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const onHome = loc.pathname === '/'

  const goProduct = (p) => {
    setSearch({ product: p.id })
    nav(p.to)
    setOpen(false)
    if (p.id === 'flights' && loc.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className={`site-header ${onHome ? 'on-hero' : 'solid'}`}>
        <div className="container-wide inner">
          <Logo />
          <nav className="product-nav" aria-label="Travel products">
            {PRODUCTS.map((p) => {
              const active =
                (p.to === '/' && loc.pathname === '/' && search.product === 'flights') ||
                (p.to !== '/' && loc.pathname.startsWith(p.to)) ||
                (loc.pathname === '/' && search.product === p.id)
              const ProductIcon = p.Icon
              return (
                <button
                  key={p.id}
                  className={active ? 'active' : ''}
                  onClick={() => goProduct(p)}
                  type="button"
                >
                  <ProductIcon size={17} strokeWidth={2} />
                  <span>{p.label}</span>
                  {active && (
                    <motion.span
                      layoutId="navActivePill"
                      className="product-nav__pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="header-right">
            <button className="ghost-btn offers-pill" type="button" onClick={() => nav('/offers')}>
              <Sparkles size={14} />
              <span>Offers</span>
            </button>
            <select
              className="pill-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              aria-label="Currency"
            >
              <option value="INR">₹ INR</option>
              <option value="AED">AED</option>
              <option value="USD">$ USD</option>
              <option value="GBP">£ GBP</option>
              <option value="SAR">SAR</option>
              <option value="QAR">QAR</option>
            </select>
            <select
              className="pill-select country-select"
              value={country.id}
              onChange={(e) => setCountry(COUNTRIES.find((c) => c.id === e.target.value))}
              aria-label="Country"
            >
              {COUNTRIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
            {user ? (
              <>
                <button className="ghost-btn" type="button" onClick={() => nav('/bookings')}>
                  <Ticket size={15} />
                  <span>Bookings</span>
                </button>
                <button className="menu-btn" type="button" onClick={() => nav('/account')}>
                  <User size={14} />
                  <span>{user.name.split(' ')[0]}</span>
                </button>
                <button className="ghost-btn" type="button" onClick={logout} aria-label="Logout" title="Logout">
                  <LogOut size={15} />
                </button>
              </>
            ) : (
              <button className="menu-btn" type="button" onClick={() => nav('/login')}>
                Login / Join
              </button>
            )}
            <button className="icon-btn" type="button" aria-label="Open menu" onClick={() => setOpen(true)}>
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-drawer__head">
                <Logo />
                <button type="button" className="drawer-close" onClick={() => setOpen(false)} aria-label="Close menu">
                  <X size={20} />
                </button>
              </div>
              <div className="mobile-drawer__links">
                {PRODUCTS.map((p) => {
                  const ProductIcon = p.Icon
                  return (
                    <a
                      key={p.id}
                      href={p.to}
                      onClick={(e) => {
                        e.preventDefault()
                        goProduct(p)
                      }}
                    >
                      <ProductIcon size={18} />
                      <span>{p.label}</span>
                    </a>
                  )
                })}
                <hr />
                <Link to="/offers" onClick={() => setOpen(false)}>
                  <Sparkles size={18} />
                  <span>Exclusive Offers</span>
                </Link>
                <Link to="/bookings" onClick={() => setOpen(false)}>
                  <Ticket size={18} />
                  <span>My Bookings</span>
                </Link>
                <Link to={user ? '/account' : '/login'} onClick={() => setOpen(false)}>
                  <User size={18} />
                  <span>{user ? `Account (${user.name.split(' ')[0]})` : 'Login / Register'}</span>
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export { PRODUCTS }
