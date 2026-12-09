import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Minus, Plus, Search } from 'lucide-react'
import { searchAirports, airportByCode, prettyDate, weekday, toISODate, parseISODate, addDays, todayISO } from './utils'

export function CityPicker({ value, onChange, label = 'City' }) {
  const [q, setQ] = useState('')
  const list = useMemo(() => searchAirports(q), [q])
  const selected = airportByCode(value)
  return (
    <div className="popover" role="listbox" aria-label={label}>
      <div className="popover-search">
        <Search size={15} />
        <input
          autoFocus
          className="search-box"
          placeholder="Search city, country or airport code..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <div className="popover-list">
        {list.map((a) => (
          <button key={a.code} type="button" className={`opt ${a.code === value ? 'on' : ''}`} onClick={() => onChange(a.code)}>
            <span>
              <b>{a.city}</b>
              <span>{a.name}, {a.country}</span>
            </span>
            <span className="code">{a.code}</span>
          </button>
        ))}
        {!list.length && <div className="empty">No matches. Try Delhi, Dubai, BOM…</div>}
      </div>
      {selected && <p className="meta popover-foot">Selected: {selected.city} ({selected.code})</p>}
    </div>
  )
}

export function TextCityPicker({ value, onChange, options, placeholder = 'Search city or area', allowCustom = true }) {
  const [q, setQ] = useState('')
  const typed = q.trim()
  const list = options.filter((o) => o.toLowerCase().includes(typed.toLowerCase())).slice(0, 12)
  const shown = list.length ? list : options.slice(0, 8)
  const showCustom = allowCustom && typed.length > 1 && !options.some((o) => o.toLowerCase() === typed.toLowerCase())
  return (
    <div className="popover">
      <div className="popover-search">
        <Search size={15} />
        <input autoFocus className="search-box" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} />
      </div>
      <div className="popover-list">
        {showCustom && (
          <button type="button" className="opt on" onClick={() => onChange(typed)}>
            <span><b>Use “{typed}”</b><span>Custom location</span></span>
          </button>
        )}
        {shown.map((c) => (
          <button key={c} type="button" className={`opt ${c === value ? 'on' : ''}`} onClick={() => onChange(c)}>
            <span><b>{c}</b></span>
          </button>
        ))}
        {!shown.length && !showCustom && <div className="empty">Type a city, airport or area</div>}
      </div>
    </div>
  )
}

function Month({ year, month, selected, rangeEnd, onPick, min }) {
  const first = new Date(year, month, 1)
  const start = first.getDay()
  const days = new Date(year, month + 1, 0).getDate()
  const cells = Array.from({ length: start + days }, (_, i) => (i < start ? null : i - start + 1))
  const minDate = min ? parseISODate(min) : parseISODate(todayISO())
  const inRange = (iso) => selected && rangeEnd && iso > selected && iso < rangeEnd
  return (
    <div>
      <h4>{first.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</h4>
      <div className="dow">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i}>{d}</span>)}</div>
      <div className="days">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />
          const iso = toISODate(new Date(year, month, d))
          const disabled = parseISODate(iso) < minDate
          const on = iso === selected || iso === rangeEnd
          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              className={`${on ? 'on' : ''} ${inRange(iso) ? 'in' : ''}`}
              onClick={() => onPick(iso)}
            >
              {d}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function Calendar({ value, end, onChange, range = false, min }) {
  const base = parseISODate(value || todayISO())
  const [cursor, setCursor] = useState(new Date(base.getFullYear(), base.getMonth(), 1))
  const next = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1)
  return (
    <div className="popover cal">
      <div className="cal-head">
        <button type="button" className="btn-light" aria-label="Previous month" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}>
          <ChevronLeft size={16} />
        </button>
        <span className="cal-hint">{range ? 'Pick return date' : 'Pick travel date'}</span>
        <button type="button" className="btn-light" aria-label="Next month" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}>
          <ChevronRight size={16} />
        </button>
      </div>
      <div className="cal-grid">
        <Month year={cursor.getFullYear()} month={cursor.getMonth()} selected={value} rangeEnd={end} onPick={onChange} min={min} />
        <Month year={next.getFullYear()} month={next.getMonth()} selected={value} rangeEnd={end} onPick={onChange} min={min} />
      </div>
      {range && <p className="meta" style={{ marginTop: 8 }}>Select a return date after departure.</p>}
    </div>
  )
}

export function TravellerPicker({ adults, children, infants, cabin, onChange }) {
  const set = (k, n) => onChange({ [k]: Math.max(k === 'adults' ? 1 : 0, Math.min(9, n)) })
  return (
    <div className="popover trav">
      {[
        ['adults', 'Adults', '12y+', adults],
        ['children', 'Children', '2–12y', children],
        ['infants', 'Infants', 'Under 2', infants],
      ].map(([k, label, sub, val]) => (
        <div className="trav-row" key={k}>
          <div>
            <b>{label}</b>
            <div className="meta">{sub}</div>
          </div>
          <div className="stepper">
            <button type="button" onClick={() => set(k, val - 1)} aria-label={`Decrease ${label}`}>
              <Minus size={14} />
            </button>
            <span>{val}</span>
            <button type="button" onClick={() => set(k, val + 1)} aria-label={`Increase ${label}`}>
              <Plus size={14} />
            </button>
          </div>
        </div>
      ))}
      <div className="cabin-picks">
        {['economy', 'premium', 'business', 'first'].map((c) => (
          <button key={c} type="button" className={cabin === c ? 'on' : ''} onClick={() => onChange({ cabin: c })}>
            {c === 'premium' ? 'Premium Eco' : c[0].toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>
      <p className="meta" style={{ paddingTop: 10 }}>
        {cabin === 'economy' ? '7 kg cabin + 15 kg check-in on most domestic fares.' : '7 kg cabin + 30 kg check-in on this cabin.'}
      </p>
    </div>
  )
}

export function Field({ label, value, sub, hint, open, onClick, children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClick?.(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open, onClick])

  return (
    <div className={`field ${open ? 'open' : ''} ${className}`} ref={ref} onClick={() => onClick?.(true)}>
      <label>{label}</label>
      <div className="value">{value}</div>
      {sub && <div className="sub">{sub}</div>}
      {hint && <div className="hint">{hint}</div>}
      <AnimatePresence>
        {open && (
          <motion.div
            className="popover-wrap"
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { addDays, todayISO, airportByCode, prettyDate, weekday }
