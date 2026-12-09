import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageSquare, X, Send, Sparkles, Headphones, CheckCircle2 } from 'lucide-react'
import Header from './Header'
import Footer from './Footer'
import { useApp } from './store'
import HumanDesk from './HumanDesk'
import { COMPANY } from './data'
import { PageFade } from './MotionPrimitives'

const HUMAN_RE = /\b(human|agent|person|executive|representative|callback|call me|talk to)\b/i

const FAQ = [
  ['cheap flights', 'Use SWADES on Tuesdays or PARDES on Thursdays. Filter nonstop on the results page for the best time-to-price mix.'],
  ['cancel', 'Open My Bookings, pick the ticket and tap Cancel. Flexi fares refund faster; Saver fares may retain an airline fee.'],
  ['visa', 'Start on the Visa tab, pick the country, check the document list and apply. UAE tourist e-visas typically clear in 3–4 working days.'],
  ['baggage', 'Economy includes 7 kg cabin and 15 kg check-in on most domestic fares. International baggage allowances appear on your e-ticket.'],
  ['hello', `Hi! I am ${COMPANY.brand} Concierge. Ask me about flights, hotels, visas, promo codes or bookings.`],
]

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [human, setHuman] = useState(false)
  const [text, setText] = useState('')
  const [log, setLog] = useState([
    { who: 'bot', text: `Hi, I am ${COMPANY.brand} Concierge. Search flights, hotels, visas & coupons — how can I help?` },
  ])

  const send = (e) => {
    e.preventDefault()
    const q = text.trim()
    if (!q) return
    setText('')
    if (HUMAN_RE.test(q)) {
      setLog((l) => [...l, { who: 'me', text: q }, { who: 'bot', text: 'Connecting you to a live travel specialist…' }])
      setHuman(true)
      return
    }
    const hit = FAQ.find(([k]) => q.toLowerCase().includes(k))
    const reply = hit
      ? hit[1]
      : 'I can help with bookings, coupons (SWADES, PARDES, STAY75), visas and cancellations. Try asking about cheap flights or baggage, or tap Human.'
    setLog((l) => [...l, { who: 'me', text: q }, { who: 'bot', text: reply }])
  }

  return (
    <div className="chat">
      <AnimatePresence>
        {open && (
          <motion.div
            className={`chat-box ${human ? 'is-human' : ''}`}
            role="dialog"
            aria-label={`${COMPANY.brand} chat`}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          >
            {human ? (
              <HumanDesk onBack={() => setHuman(false)} />
            ) : (
              <>
                <header>
                  <span className="chat-title"><Sparkles size={15} /> {COMPANY.brand} · 24×7 Desk</span>
                  <button type="button" className="chat-human-btn" onClick={() => setHuman(true)}>
                    <Headphones size={13} /> Human
                  </button>
                </header>
                <div className="chat-log">
                  {log.map((m, i) => (
                    <div key={i} className={`bubble ${m.who}`}>{m.text}</div>
                  ))}
                </div>
                <form className="chat-input" onSubmit={send}>
                  <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about flights, visas, codes…" />
                  <button type="submit" aria-label="Send message"><Send size={15} /></button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="chat-toggle"
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        {open ? <X size={18} /> : <MessageSquare size={18} />}
        <span>{open ? 'Close' : '24×7 Concierge'}</span>
      </motion.button>
    </div>
  )
}

export default function Layout() {
  const { toast } = useApp()
  const loc = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [loc.pathname])

  return (
    <div className="app-shell">
      <div className="promo-banner">
        <p>
          <span>✦</span> Tuesday domestic deal <b>SWADES</b> · Thursday international <b>PARDES</b> · Wednesday zero fee <b>ZEROFEE</b> · Stays code <b>STAY75</b> — Interactive demo platform
        </p>
      </div>
      <Header />
      <main>
        <PageFade routeKey={loc.pathname}>
          <Outlet />
        </PageFade>
      </main>
      <Footer />
      <ChatWidget />
      <Link className="side-tab" to="/contact">Feedback</Link>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: -24, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            <CheckCircle2 size={16} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
