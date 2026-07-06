// A simple, labelled waggler/float rig diagram drawn in SVG — the exact
// set-up a beginner uses for canal/river silverfish.
export default function RigDiagram() {
  const C = { line: '#8ab4d4', float: '#00d4ff', tip: '#ff3355', shot: '#cfe6f5', hook: '#eef6ff', label: '#5a7898', water: '#0a4a66' }
  return (
    <svg viewBox="0 0 300 200" className="rig" role="img" aria-label="Float rig diagram">
      {/* water */}
      <rect x="0" y="60" width="300" height="140" fill="#06121f" />
      <line x1="0" y1="60" x2="300" y2="60" stroke={C.water} strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="6" y="54" fill={C.label} fontSize="8" letterSpacing="1">WATER SURFACE</text>

      {/* main line from rod tip */}
      <line x1="120" y1="10" x2="120" y2="52" stroke={C.line} strokeWidth="1.2" />
      <text x="128" y="20" fill={C.label} fontSize="8">main line (4 lb)</text>

      {/* float */}
      <line x1="120" y1="38" x2="120" y2="92" stroke={C.line} strokeWidth="1.2" />
      <rect x="117.5" y="42" width="5" height="6" fill={C.tip} />
      <ellipse cx="120" cy="60" rx="6" ry="14" fill={C.float} />
      <text x="132" y="58" fill={C.label} fontSize="8">float — only the</text>
      <text x="132" y="68" fill={C.label} fontSize="8">tip shows above water</text>

      {/* shot */}
      <circle cx="120" cy="104" r="3.2" fill={C.shot} />
      <circle cx="120" cy="116" r="3.2" fill={C.shot} />
      <circle cx="120" cy="128" r="2.8" fill={C.shot} />
      <text x="132" y="116" fill={C.label} fontSize="8">split shot (cock the</text>
      <text x="132" y="126" fill={C.label} fontSize="8">float, sink the line)</text>

      {/* hook length + hook */}
      <line x1="120" y1="92" x2="120" y2="160" stroke={C.line} strokeWidth="1.2" />
      <path d="M120 160 q0 10 -7 10 q-7 0 -7 -7" fill="none" stroke={C.hook} strokeWidth="1.6" />
      <circle cx="104" cy="171" r="2.5" fill="#c08a44" />
      <text x="60" y="168" fill={C.label} fontSize="8" textAnchor="end">hook (size 16–18)</text>
      <text x="60" y="178" fill={C.label} fontSize="8" textAnchor="end">+ 2 maggots</text>

      {/* bed */}
      <rect x="0" y="186" width="300" height="14" fill="#0a1628" />
      <text x="6" y="196" fill={C.label} fontSize="8">river / canal bed</text>
    </svg>
  )
}
