import { useId } from 'react'

const SOCIALS = [
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com' },
  { id: 'facebook', label: 'Facebook', href: 'https://facebook.com' },
]

function InstagramIcon({ gid }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id={gid} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${gid})`} />
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4.1" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="17.4" cy="6.6" r="1.15" fill="#fff" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#0A66C2" />
      <path fill="#fff" d="M7.15 9.35H4.95V19h2.2V9.35zM6.05 4.7a1.3 1.3 0 1 0 .02 2.6 1.3 1.3 0 0 0-.02-2.6zM19.2 19h-2.2v-4.65c0-1.11-.02-2.53-1.54-2.53-1.55 0-1.79 1.2-1.79 2.45V19h-2.2V9.35h2.11v1.31h.03c.29-.55 1.01-1.13 2.08-1.13 2.23 0 2.64 1.47 2.64 3.38V19z" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path fill="#fff" d="M15.35 12.55h-2.05V19h-2.7v-6.45H8.9v-2.3h1.7V8.95c0-1.68.8-4.1 4.05-4.1h2.35v2.55h-1.7c-.28 0-.85.14-.85.93v1.92h2.6l-.7 2.3z" />
    </svg>
  )
}

const ICONS = {
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
}

export default function SocialLinks() {
  const gid = `ig-${useId().replace(/:/g, '')}`
  return (
    <div className="social-row">
      {SOCIALS.map((s) => {
        const Icon = ICONS[s.id]
        return (
          <a
            key={s.id}
            className={`social-btn social-btn--${s.id}`}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
          >
            {s.id === 'instagram' ? <InstagramIcon gid={gid} /> : <Icon />}
          </a>
        )
      })}
    </div>
  )
}
