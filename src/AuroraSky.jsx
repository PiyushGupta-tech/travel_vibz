export default function AuroraSky({ variant = 'default' }) {
  return (
    <div className={`aurora-sky aurora-sky--${variant}`} aria-hidden="true">
      {/* Warm liquid terracotta-amber mesh */}
      <div className="aurora-mesh" />
      <div className="aurora-orb orb-1" />
      <div className="aurora-orb orb-2" />
      <div className="aurora-orb orb-3" />
      <div className="aurora-orb orb-4" />

      {/* 3D Perspective Horizon Grid */}
      <div className="horizon-grid" />

      {/* Diagonal Shooting Comet Light Streaks */}
      <span className="comet-streak cm-1" />
      <span className="comet-streak cm-2" />
      <span className="comet-streak cm-3" />

      {/* Rising Golden Ember Bokeh */}
      <span className="ember-dot em-1" />
      <span className="ember-dot em-2" />
      <span className="ember-dot em-3" />
      <span className="ember-dot em-4" />
      <span className="ember-dot em-5" />
      <span className="ember-dot em-6" />
      <span className="ember-dot em-7" />
      <span className="ember-dot em-8" />

      {/* Rotating Celestial Astrolabe Rings + Flowing Golden Silk Waves */}
      <svg className="aurora-svg" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="silkGrad1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0" />
            <stop offset="35%" stopColor="#fcd34d" stopOpacity="0.55" />
            <stop offset="70%" stopColor="#ea580c" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#c2410c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silkGrad2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#9a3412" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="astrolabeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#c2410c" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#1c110a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft central desert sun aura */}
        <circle cx="720" cy="310" r="320" fill="url(#astrolabeGlow)" />

        {/* Counter-rotating Celestial Astrolabe / Compass Rings */}
        <g className="astro-ring astro-outer" transform="translate(720 310)">
          <circle r="275" fill="none" stroke="rgba(252, 211, 77, 0.16)" strokeWidth="1.2" strokeDasharray="3 11" />
          <circle r="262" fill="none" stroke="rgba(251, 146, 60, 0.14)" strokeWidth="0.9" />
          <circle cx="275" cy="0" r="3.8" fill="#fde68a" />
          <circle cx="-275" cy="0" r="3" fill="#fb923c" />
        </g>

        <g className="astro-ring astro-mid" transform="translate(720 310)">
          <circle r="200" fill="none" stroke="rgba(253, 230, 138, 0.2)" strokeWidth="1.2" strokeDasharray="24 14 4 14" />
          <circle cx="0" cy="-200" r="4" fill="#fbbf24" />
          <circle cx="0" cy="200" r="3.2" fill="#f97316" />
        </g>

        <g className="astro-ring astro-inner" transform="translate(720 310)">
          <circle r="132" fill="none" stroke="rgba(251, 191, 36, 0.22)" strokeWidth="1" strokeDasharray="6 8" />
          <polygon points="0,-138 5,-126 -5,-126" fill="#fde68a" opacity="0.7" />
          <polygon points="0,138 5,126 -5,126" fill="#fb923c" opacity="0.6" />
        </g>

        {/* Flowing Golden Silk Topographic Ribbons */}
        <path
          className="silk-wave wave-1"
          d="M-120 420 C 180 320, 420 500, 740 370 S 1200 220, 1560 360"
          fill="none"
          stroke="url(#silkGrad1)"
          strokeWidth="2.4"
        />
        <path
          className="silk-wave wave-2"
          d="M-120 470 C 220 380, 480 540, 800 410 S 1240 280, 1560 420"
          fill="none"
          stroke="url(#silkGrad2)"
          strokeWidth="1.6"
        />
        <path
          className="silk-wave wave-3"
          d="M-120 210 C 260 130, 520 290, 860 175 S 1260 95, 1560 220"
          fill="none"
          stroke="url(#silkGrad1)"
          strokeWidth="1.4"
          opacity="0.6"
        />
      </svg>
    </div>
  )
}
