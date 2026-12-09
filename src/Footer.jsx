import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { COMPANY } from './data'
import SocialLinks from './SocialLinks'
import { Logo } from './Header'

const TABS = [
  {
    id: 'why',
    label: `Why ${COMPANY.brand}?`,
    body: `${COMPANY.brand} is your modern, always-on travel studio for flights, boutique hotels, holiday packages, express visas, intercity buses, ocean cruises and airport cabs. Compare transparent fares, apply instant coupons and manage every itinerary from one calm dashboard.`,
  },
  {
    id: 'company',
    label: 'Company Information',
    body: `${COMPANY.brand} operates from ${COMPANY.address}. Reach our 24×7 helpline at ${COMPANY.phone} or email ${COMPANY.email}. We bring airline inventory, curated stays and visa desks together with zero clutter.`,
  },
  {
    id: 'app',
    label: `${COMPANY.brand} on Mobile`,
    body: `Carry ${COMPANY.brand} in your pocket — instant fare alerts, offline PNR boarding passes, one-tap seat picks and app-exclusive flash deals. Crafted for mobile browsers today and native iOS & Android apps.`,
  },
]

export default function Footer() {
  const [tab, setTab] = useState('why')
  const current = TABS.find((t) => t.id === tab)

  return (
    <footer className="site-footer">
      <div className="footer-hero">
        <div className="container footer-hero__inner">
          <div>
            <span className="footer-hero__kicker">Your next vibe starts here</span>
            <h2 className="footer-wordmark">
              TRAVEL<em>vibZ</em>
            </h2>
            <p>{COMPANY.tagline} · flights, stays, visas and getaways in one calm desk.</p>
          </div>
          <Link to="/" className="footer-hero__cta">Start a search →</Link>
        </div>
      </div>

      <div className="footer-tabs">
        <div className="container row">
          {TABS.map((t) => (
            <button key={t.id} className={tab === t.id ? 'on' : ''} type="button" onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="footer-panel">
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.p
              key={tab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {current.body}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="footer-mid">
        <div className="container cols">
          <div>
            <Logo light />
            <h4 style={{ marginTop: 18 }}>Explore</h4>
            <p className="footer-inline-links">
              <Link to="/">International flights</Link> / <Link to="/">Domestic flights</Link> /{' '}
              <Link to="/hotels">Hotels</Link> / <Link to="/visa">Visa</Link> /{' '}
              <Link to="/holidays">Tour packages</Link> / <Link to="/cruise">Cruise lines</Link>
            </p>
            <h4>We accept</h4>
            <div className="pay-row">
              {['Visa', 'Mastercard', 'RuPay', 'UPI', 'NetBanking', 'Amex'].map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </div>

          <div>
            <h4>Company</h4>
            <p><Link to="/about">About us</Link></p>
            <p><Link to="/contact">Branches / Contact</Link></p>
            <p><Link to="/faq">FAQs</Link></p>
            <p><Link to="/legal">Legal & Privacy</Link></p>
          </div>

          <div>
            <h4>Support</h4>
            <p><Link to="/support">Travel advisory</Link></p>
            <p><Link to="/bookings">Manage booking</Link></p>
            <p><Link to="/offers">Offers & coupons</Link></p>
            <p><Link to="/holidays">Holiday packages</Link></p>
          </div>

          <div>
            <h4>Connect</h4>
            <SocialLinks />
            <p style={{ marginTop: 12 }}>Helpline: <a href={COMPANY.phoneHref}>{COMPANY.phone}</a></p>
            <p><a href={COMPANY.emailHref}>{COMPANY.email}</a></p>
          </div>
        </div>
      </div>

      <div className="legal">
        <div className="container legal-inner">
          <span>Copyright © {new Date().getFullYear()} {COMPANY.brand}. All rights reserved.</span>
          <span>{COMPANY.phone} · {COMPANY.site}</span>
        </div>
      </div>
    </footer>
  )
}
