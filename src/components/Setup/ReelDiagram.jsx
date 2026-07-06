const C = { metal: '#9fb6d6', dark: '#16383b', line: '#00d4ff', label: '#5a7898', hot: '#ff3355', good: '#00ff88', spool: '#0c242c' }

// Labelled spinning-reel anatomy — the parts that matter for tangles.
export function ReelAnatomy() {
  return (
    <svg viewBox="0 0 300 200" className="rig" role="img" aria-label="Spinning reel anatomy">
      {/* stem + body */}
      <rect x="138" y="120" width="16" height="46" fill={C.dark} stroke={C.metal} />
      <rect x="118" y="100" width="56" height="28" rx="3" fill={C.dark} stroke={C.metal} />
      {/* spool */}
      <ellipse cx="146" cy="74" rx="40" ry="20" fill={C.spool} stroke={C.metal} strokeWidth="1.5" />
      <ellipse cx="146" cy="58" rx="40" ry="20" fill={C.spool} stroke={C.metal} strokeWidth="1.5" />
      <rect x="106" y="58" width="80" height="16" fill={C.spool} stroke="none" />
      <line x1="106" y1="58" x2="106" y2="74" stroke={C.metal} />
      <line x1="186" y1="58" x2="186" y2="74" stroke={C.metal} />
      {/* line on spool + FILL LINE marker */}
      <ellipse cx="146" cy="60" rx="34" ry="15" fill="none" stroke={C.line} strokeWidth="1" strokeDasharray="2 2" />
      <line x1="196" y1="52" x2="230" y2="44" stroke={C.good} strokeWidth="1" />
      <text x="232" y="42" fill={C.good} fontSize="8">fill to ~3mm</text>
      <text x="232" y="52" fill={C.good} fontSize="8">below the lip</text>
      {/* bail arm (open) */}
      <path d="M108 64 q-18 -26 30 -40 q44 -10 56 22" fill="none" stroke={C.hot} strokeWidth="2.5" />
      <text x="150" y="14" fill={C.hot} fontSize="8" textAnchor="middle">BAIL ARM — flip by hand</text>
      {/* line roller */}
      <circle cx="194" cy="46" r="5" fill={C.dark} stroke={C.line} strokeWidth="1.5" />
      <line x1="199" y1="44" x2="232" y2="70" stroke={C.label} />
      <text x="234" y="72" fill={C.label} fontSize="8">line roller —</text>
      <text x="234" y="82" fill={C.label} fontSize="8">line must sit here</text>
      {/* drag knob */}
      <circle cx="146" cy="58" r="6" fill={C.metal} />
      <line x1="146" y1="58" x2="92" y2="96" stroke={C.label} />
      <text x="40" y="100" fill={C.label} fontSize="8">drag knob</text>
      {/* handle */}
      <line x1="174" y1="114" x2="210" y2="114" stroke={C.metal} strokeWidth="3" />
      <circle cx="214" cy="114" r="6" fill={C.dark} stroke={C.metal} />
      <text x="200" y="138" fill={C.label} fontSize="8">handle</text>
      {/* line out */}
      <path d="M194 46 q-60 -6 -190 18" fill="none" stroke={C.line} strokeWidth="1.2" />
      <text x="8" y="78" fill={C.label} fontSize="8">main line</text>
    </svg>
  )
}

// The single biggest fix: close the bail BY HAND, then take up slack.
export function BailClose() {
  return (
    <svg viewBox="0 0 300 96" className="rig" role="img" aria-label="Close the bail by hand">
      <text x="8" y="14" fill={C.label} fontSize="9" letterSpacing="1">AFTER CASTING — DON'T WIND IT SHUT</text>
      {/* bad */}
      <text x="74" y="38" fill={C.hot} fontSize="9" textAnchor="middle">✗ winding handle</text>
      <path d="M30 70 q44 -30 88 0" fill="none" stroke={C.hot} strokeWidth="2" />
      <path d="M70 56 q8 8 0 16 q-8 -2 -4 -10" fill="none" stroke={C.hot} strokeWidth="1.4" />
      <text x="74" y="88" fill={C.hot} fontSize="8" textAnchor="middle">leaves a loose loop → knot</text>
      {/* good */}
      <text x="222" y="38" fill={C.good} fontSize="9" textAnchor="middle">✓ flip with your hand</text>
      <path d="M178 70 q44 -30 88 0" fill="none" stroke={C.good} strokeWidth="2" />
      <circle cx="222" cy="56" r="4" fill={C.good} />
      <text x="222" y="88" fill={C.good} fontSize="8" textAnchor="middle">then tighten — no loop</text>
    </svg>
  )
}
