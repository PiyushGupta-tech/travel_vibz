import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Ticket, LogOut, ShieldAlert, ArrowRight, User } from 'lucide-react'
import { useApp } from '../store'
import { money, prettyDate, isEmail, isPhone } from '../utils'
import { COMPANY } from '../data'

export function LoginPage() {
  const { login, register, user } = useApp()
  const nav = useNavigate()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [err, setErr] = useState('')

  if (user) return <Navigate to="/account" replace />

  const submit = (e) => {
    e.preventDefault()
    if (!isEmail(form.email)) return setErr('Enter a valid email address')
    if (form.password.length < 6) return setErr('Password must be 6+ characters')
    if (mode === 'register') {
      if (!form.name.trim()) return setErr('Full name is required')
      if (!isPhone(form.phone)) return setErr('Enter a 10-digit Indian mobile number')
      if (register(form)) nav('/')
    } else if (login(form)) {
      nav('/')
    }
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <div className="auth-page">
      <motion.form
        className="auth-card"
        onSubmit={submit}
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <span className="pill" style={{ marginBottom: 10 }}>{COMPANY.brand} Member</span>
        <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
        <p className="meta" style={{ marginBottom: 18 }}>Book faster, access saved PNRs and unlock member-only coupons.</p>
        <div className="form-grid one">
          {mode === 'register' && <label>Full name<input value={form.name} placeholder="Aarav Sharma" onChange={set('name')} /></label>}
          <label>Email<input value={form.email} placeholder="you@example.com" onChange={set('email')} /></label>
          {mode === 'register' && <label>Mobile (10-digit)<input value={form.phone} placeholder="9876543210" onChange={set('phone')} /></label>}
          <label>Password<input type="password" value={form.password} placeholder="••••••••" onChange={set('password')} /></label>
        </div>
        {err && <p className="err">{err}</p>}
        <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', marginTop: 14 }}>
          {mode === 'login' ? 'Login' : 'Create account'} <ArrowRight size={15} />
        </button>
        <p className="auth-switch">
          {mode === 'login' ? (
            <button type="button" onClick={() => { setMode('register'); setErr('') }}>New to {COMPANY.brand}? Register</button>
          ) : (
            <button type="button" onClick={() => { setMode('login'); setErr('') }}>Already have an account? Login</button>
          )}
        </p>
      </motion.form>
    </div>
  )
}

export function AccountPage() {
  const { user, logout, bookings } = useApp()
  if (!user) return <Navigate to="/login" replace />
  return (
    <div className="container" style={{ padding: '36px 0 56px', maxWidth: 720 }}>
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
          <div className="avatar-circle"><User size={24} /></div>
          <div>
            <h2 style={{ textAlign: 'left', margin: 0 }}>{user.name}</h2>
            <p className="meta">{user.email} · +91 {user.phone}</p>
          </div>
        </div>
        <p className="meta">{bookings.length} saved booking{bookings.length === 1 ? '' : 's'} on this browser</p>
        <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
          <Link className="btn-primary" to="/bookings"><Ticket size={15} /> My bookings</Link>
          <button className="btn-outline" type="button" onClick={logout}><LogOut size={15} /> Logout</button>
        </div>
      </div>
    </div>
  )
}

export function BookingsPage() {
  const { bookings, cancelBooking, currency } = useApp()
  if (!bookings.length) {
    return (
      <div className="container empty" style={{ padding: '64px 0' }}>
        <Ticket size={36} style={{ opacity: 0.4, marginBottom: 10 }} />
        <h3>No bookings yet</h3>
        <p className="meta" style={{ margin: '6px 0 18px' }}>Search flights, hotels or holidays to issue your first demo PNR.</p>
        <Link className="btn-primary" to="/">Search flights <ArrowRight size={15} /></Link>
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '32px 0 56px', maxWidth: 900 }}>
      <span className="sec-kicker">Your itineraries</span>
      <h2 style={{ textAlign: 'left', marginBottom: 20 }}>My <b>bookings</b></h2>
      {bookings.map((b) => (
        <motion.article key={b.id} className="card booking-row" whileHover={{ y: -2 }}>
          <div>
            <span className={`badge ${b.status === 'cancelled' ? 'bad' : ''}`}>{b.status}</span>
            <h3 style={{ marginTop: 6 }}>PNR {b.id}</h3>
            <p>{b.checkout.title || `${b.checkout.flights?.[0]?.fromCity} → ${b.checkout.flights?.[0]?.toCity}`}</p>
            <p className="meta">{prettyDate(b.createdAt.slice(0, 10))} · {money(b.total, currency)}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Link className="btn-outline" to={`/book/confirmation/${b.id}`}>View e-ticket</Link>
            {b.status === 'confirmed' && (
              <button className="btn-outline" type="button" onClick={() => cancelBooking(b.id)}>Cancel</button>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  )
}

export function SupportPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 820 }}>
        <span className="sec-kicker">Before you fly</span>
        <h2 style={{ textAlign: 'left', marginBottom: 18 }}>Travel <b>advisory</b></h2>
        <div className="card">
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <ShieldAlert size={22} style={{ color: 'var(--accent)', flex: 'none', marginTop: 2 }} />
            <div>
              <h3>Essential traveller checklist</h3>
              <p style={{ marginTop: 8 }}>
                Carry a valid government photo ID for domestic flights and a passport with at least 6 months validity for international trips.
                Always recheck airline baggage allowances and embassy visa rules before live travel. This interactive showcase simulates the full booking flow locally in your browser.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
