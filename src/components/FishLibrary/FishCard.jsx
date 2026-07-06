function FishGlyph({ palette }) {
  return (
    <svg viewBox="0 0 120 60" width="106" height="53" aria-hidden="true">
      <defs>
        <linearGradient id={`g-${palette.body}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.back} />
          <stop offset="0.55" stopColor={palette.body} />
          <stop offset="1" stopColor={palette.belly} />
        </linearGradient>
      </defs>
      <path d="M14 30 L2 16 L6 30 L2 44 Z" fill={palette.fin} />
      <path d="M14 30 C30 8, 84 8, 104 30 C84 52, 30 52, 14 30 Z" fill={`url(#g-${palette.body})`} stroke={palette.back} strokeWidth="1.5" />
      <path d="M54 13 q10 -10 22 -2 q-10 2 -22 2Z" fill={palette.fin} />
      <circle cx="92" cy="26" r="3.4" fill="#0a0a0a" />
      <circle cx="93" cy="25" r="1" fill="#fff" />
    </svg>
  )
}

export default function FishCard({ species, beginner, onSelect }) {
  return (
    <button className="fcard" onClick={() => onSelect(species.id)} style={beginner ? { borderColor: '#1e6b3e' } : undefined}>
      <div className="fcard-thumb" style={{ background: `radial-gradient(120% 120% at 50% 0%, ${species.palette.back}40, transparent 70%)` }}>
        <FishGlyph palette={species.palette} />
      </div>
      <div className="fcard-b">
        <div className="fcard-name">{beginner ? '🟢 ' : ''}{species.commonName}</div>
        <div className="fcard-latin">{species.latinName}</div>
        <div className="fcard-meta"><span className="pill">{species.family}</span></div>
      </div>
    </button>
  )
}
