import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  GraduationCap,
  Globe2,
  MoonStar,
  BookMarked,
  PlaneTakeoff,
  Package,
  TrainFront,
  Presentation,
  Briefcase,
} from 'lucide-react'

export const EXTRA_SERVICES = [
  { id: 'academy', label: 'Academy', to: '/desk/academy', Icon: GraduationCap },
  { id: 'study-abroad', label: 'Study Abroad', to: '/desk/study-abroad', Icon: Globe2 },
  { id: 'umrah', label: 'Umrah', to: '/desk/umrah', Icon: MoonStar },
  { id: 'passport', label: 'Passport', to: '/desk/passport', Icon: BookMarked },
  { id: 'charters', label: 'Charters', to: '/desk/charters', Icon: PlaneTakeoff },
  { id: 'cargo', label: 'Cargo', to: '/desk/cargo', Icon: Package },
  { id: 'irctc', label: 'IRCTC Agent', to: '/desk/irctc', Icon: TrainFront },
  { id: 'mice', label: 'MICE', to: '/desk/mice', Icon: Presentation },
  { id: 'corporate', label: 'Corporate', to: '/desk/corporate', Icon: Briefcase },
]

export const EXTRA_DESKS = {
  academy: {
    kicker: 'Learning',
    title: 'Travel Academy',
    lead: 'IATA-style courses for new consultants, ticketing desks and in-house corporate bookers.',
    points: [
      'Foundation and advanced fare construction',
      'GDS-style search practice on this interactive platform',
      'Certificate of completion for your team file',
    ],
  },
  'study-abroad': {
    kicker: 'Education',
    title: 'Study Abroad Desk',
    lead: 'University-city flights, student concession fares, visas and first-week hotel holds in one itinerary.',
    points: [
      'Student fare on the flight search (carry valid college ID at airport)',
      'Visa packs for UK, Schengen, USA, Canada and Australia',
      'Airport pickup and first-week stay options bundled',
    ],
  },
  umrah: {
    kicker: 'Pilgrimage',
    title: 'Umrah Packages',
    lead: 'Jeddah and Madinah arrivals with serene hotel nights close to the Haram — group and family movements.',
    points: [
      'Seasonal Jeddah & Madinah flight inventory',
      'Visa assistance notes integrated at checkout',
      'Hotel nights bundled directly with our holiday desk',
    ],
  },
  passport: {
    kicker: 'Documents',
    title: 'Passport Assistance',
    lead: 'Fresh issue, re-issue and Tatkaal-style document checklists before you lock international tickets.',
    points: [
      'Photo and document readiness checklist',
      'Name-as-on-passport verification at checkout',
      'Walk-in help at TRAVELvibZ city lounges',
    ],
  },
  charters: {
    kicker: 'Groups',
    title: 'Private & Group Charters',
    lead: 'Ad-hoc aircraft charters for pilgrim groups, sports teams, destination weddings and corporate offsites.',
    points: [
      'Seat blocks from 20 guests up to a full aircraft',
      'Empty-leg and one-way positioning quotes',
      'A dedicated movements coordinator 24×7',
    ],
  },
  cargo: {
    kicker: 'Freight',
    title: 'Air Cargo Desk',
    lead: 'Airport-to-airport cargo on the same corridors we ticket — commercial samples, excess baggage and freight.',
    points: [
      'General cargo and temperature-controlled handling notes',
      'Express airport drop at DEL, BOM, BLR and DXB',
      'Rapid quote from our central cargo cell',
    ],
  },
  irctc: {
    kicker: 'Rail',
    title: 'IRCTC Rail Desk',
    lead: 'Train PNR support alongside flights and hotels so your surface sector stays synced with the same trip.',
    points: [
      'Authorised-agent style rail booking assistance',
      'Seamless station-to-airport hotel connections',
      'Group coach requests via any city desk',
    ],
  },
  mice: {
    kicker: 'Events',
    title: 'MICE Movements',
    lead: 'Meetings, incentives, conferences and exhibitions — flights, rooms and coaches under one coordinator.',
    points: [
      'Rooming lists and consolidated flight manifests',
      'On-site hospitality desk at the venue city',
      'Incentive trips with curated holiday packaging',
    ],
  },
  corporate: {
    kicker: 'Business',
    title: 'Corporate Travel',
    lead: 'Policy-aware booking for SMEs and enterprises: smart fare caps, GST invoices and unified billing.',
    points: [
      'Company profile and traveller roster management',
      'Monthly GST-ready consolidated statements',
      'After-hours TRAVELvibZ live concierge for duty travellers',
    ],
  },
}

export default function ExtraBar() {
  return (
    <motion.nav
      className="extra-bar"
      aria-label="More travel services"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      {EXTRA_SERVICES.map((item, i) => {
        const ItemIcon = item.Icon
        return (
          <span key={item.id} className="extra-bar__pair">
            {i > 0 && <span className="extra-bar__div" aria-hidden="true" />}
            <Link to={item.to} className="extra-bar__item">
              <ItemIcon size={17} strokeWidth={1.9} />
              <span>{item.label}</span>
            </Link>
          </span>
        )
      })}
    </motion.nav>
  )
}
