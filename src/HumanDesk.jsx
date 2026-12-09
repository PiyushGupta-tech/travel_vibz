import { useEffect, useRef, useState } from 'react'
import { Phone, MessageCircle, Mail, ArrowLeft, Check } from 'lucide-react'
import { COMPANY } from './data'
import { isPhone } from './utils'

const AGENTS = [
  { name: 'Meera', role: 'Flights & refunds', tone: '#0f766e' },
  { name: 'Kabir', role: 'Hotels & holidays', tone: '#ea580c' },
  { name: 'Zoya', role: 'Visa desk', tone: '#d97706' },
]

const TOPICS = ['Flight', 'Hotel', 'Visa', 'Holiday', 'Refund', 'Other']

const CHANNELS = [
  { id: 'call', label: 'Call now', sub: COMPANY.phone, href: COMPANY.phoneHref, Icon: Phone },
  { id: 'whatsapp', label: 'WhatsApp', sub: 'Chat from your phone', href: COMPANY.whatsappHref, external: true, Icon: MessageCircle },
  { id: 'email', label: 'Email', sub: COMPANY.email, href: COMPANY.emailHref, Icon: Mail },
]

const EMPTY = { name: '', phone: '', topic: 'Flight', pnr: '' }

function agentFor(topic) {
  const t = topic.toLowerCase()
  return AGENTS.find((a) => a.role.toLowerCase().includes(t)) || AGENTS[0]
}

export default function HumanDesk({ onBack }) {
  const [stage, setStage] = useState('pick')
  const [form, setForm] = useState(EMPTY)
  const [err, setErr] = useState('')
  const [ticket, setTicket] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const patch = (p) => {
    setForm((f) => ({ ...f, ...p }))
    setErr('')
  }

  const submit = (e) => {
    e.preventDefault()
    const phone = form.phone.replace(/\D/g, '').slice(-10)
    if (!form.name.trim()) return setErr('Tell us your name')
    if (!isPhone(phone)) return setErr('Enter a 10-digit Indian mobile number')
    setStage('connecting')
    timer.current = setTimeout(() => {
      setTicket({
        id: `SV-${Date.now().toString(36).slice(-6).toUpperCase()}`,
        agent: agentFor(form.topic),
        phone,
      })
      setStage('done')
    }, 1600)
  }

  const restart = () => {
    setForm(EMPTY)
    setTicket(null)
    setStage('pick')
  }

  const firstName = form.name.trim().split(/\s+/)[0]

  return (
    <div className="human">
      <div className="human-hero">
        <button type="button" className="human-back" onClick={onBack} aria-label="Back to chat">
          <ArrowLeft size={16} />
        </button>
        <div className="human-avatars">
          {AGENTS.map((a) => (
            <span key={a.name} style={{ '--tone': a.tone }} title={`${a.name} · ${a.role}`}>
              {a.name[0]}
            </span>
          ))}
        </div>
        <h3>Talk to a travel expert</h3>
        <p><i className="human-live" /> {AGENTS.length} specialists online · 24×7</p>
      </div>

      <div className="human-body">
        {stage === 'pick' && (
          <>
            <div className="human-channels">
              {CHANNELS.map((c) => {
                const ChannelIcon = c.Icon
                return (
                  <a
                    key={c.id}
                    className={`human-channel ${c.id}`}
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <span className="ico"><ChannelIcon size={17} /></span>
                    <span>
                      <b>{c.label}</b>
                      <small>{c.sub}</small>
                    </span>
                    <em aria-hidden="true">→</em>
                  </a>
                )
              })}
            </div>
            <button type="button" className="human-cta" onClick={() => setStage('form')}>
              Request a callback
              <small>Leave your number, we ring you back</small>
            </button>
          </>
        )}

        {stage === 'form' && (
          <form className="human-form" onSubmit={submit} noValidate>
            <label>
              Your name
              <input autoFocus value={form.name} onChange={(e) => patch({ name: e.target.value })} maxLength={60} />
            </label>
            <label>
              Mobile number
              <span className="human-phone">
                <span>+91</span>
                <input
                  inputMode="numeric"
                  value={form.phone}
                  onChange={(e) => patch({ phone: e.target.value })}
                  maxLength={14}
                  placeholder="98765 43210"
                />
              </span>
            </label>
            <div>
              <p className="human-label">What do you need help with?</p>
              <div className="human-topics" role="radiogroup" aria-label="Topic">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={form.topic === t}
                    className={form.topic === t ? 'on' : ''}
                    onClick={() => patch({ topic: t })}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <label>
              <span>PNR / booking ID <i>(optional)</i></span>
              <input value={form.pnr} onChange={(e) => patch({ pnr: e.target.value.toUpperCase() })} maxLength={12} />
            </label>
            {err && <p className="err">{err}</p>}
            <div className="human-actions">
              <button type="button" className="human-ghost" onClick={() => { setErr(''); setStage('pick') }}>Back</button>
              <button type="submit" className="human-submit">Call me back</button>
            </div>
          </form>
        )}

        {stage === 'connecting' && (
          <div className="human-connecting" role="status">
            <div className="human-radar">
              <span />
              <span />
              <span />
              <b>{firstName[0]?.toUpperCase() || 'S'}</b>
            </div>
            <p>Connecting you with a {form.topic.toLowerCase()} specialist…</p>
          </div>
        )}

        {stage === 'done' && ticket && (
          <div className="human-done" role="status">
            <div className="human-check" aria-hidden="true"><Check size={22} strokeWidth={3} /></div>
            <h4>You’re in the queue, {firstName}</h4>
            <p>
              <b>{ticket.agent.name}</b> from our {ticket.agent.role.toLowerCase()} team is assigned to <b>+91 {ticket.phone}</b>.
            </p>
            <div className="human-ticket">
              <span>Ticket</span>
              <b>{ticket.id}</b>
              <span>Topic</span>
              <b>{form.topic}{form.pnr.trim() ? ` · ${form.pnr.trim()}` : ''}</b>
            </div>
            <p className="human-note">
              Demo request — no automated call is placed. Need immediate assistance? Call <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>.
            </p>
            <div className="human-actions">
              <button type="button" className="human-ghost" onClick={restart}>New request</button>
              <button type="button" className="human-submit" onClick={onBack}>Back to chat</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
