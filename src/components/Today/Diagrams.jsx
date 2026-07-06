const C = { line: '#9abcd4', hook: '#eef6ff', mag: '#e8e2c8', float: '#00d4ff', tip: '#ff3355', label: '#5a7898', water: '#0a4a66', go: '#00ff88' }

// How to put a maggot on a hook — the #1 thing a beginner doesn't know.
export function HookMaggot() {
  return (
    <svg viewBox="0 0 300 120" className="rig" role="img" aria-label="How to hook a maggot">
      <text x="8" y="16" fill={C.label} fontSize="9" letterSpacing="1">HOOK A MAGGOT THROUGH THE BLUNT (FAT) END ONLY</text>
      {/* hook */}
      <path d="M150 30 L150 70 q0 16 -14 16 q-15 0 -15 -14" fill="none" stroke={C.hook} strokeWidth="2" />
      <path d="M121 102 l-4 -8 l8 0 z" fill={C.hook} />
      <line x1="150" y1="30" x2="150" y2="20" stroke={C.line} strokeWidth="1.4" />
      <text x="158" y="26" fill={C.label} fontSize="8">to line</text>
      {/* maggot on the bend */}
      <ellipse cx="128" cy="78" rx="9" ry="6" fill={C.mag} stroke="#b9b48c" strokeWidth="0.8" transform="rotate(35 128 78)" />
      <circle cx="121" cy="84" r="1.4" fill="#8a6" />
      <text x="150" y="78" fill={C.go} fontSize="8">↖ nick the skin at the</text>
      <text x="150" y="90" fill={C.go} fontSize="8">  fat end — leave it wriggling</text>
      <text x="8" y="114" fill={C.label} fontSize="8">Bread: pinch a pea-size piece onto the hook. Corn: thread 1 grain, leave the point showing.</text>
    </svg>
  )
}

// What a bite looks like on the float — the moment to strike.
export function BiteSequence() {
  const Float = ({ x, sink, label, hot }) => (
    <g>
      <line x1={x} y1="34" x2={x} y2="78" stroke={C.water} strokeWidth="1" strokeDasharray="3 2" />
      <line x1={x} y1={20 + sink} x2={x} y2={64 + sink} stroke={C.line} strokeWidth="1.2" />
      <rect x={x - 2.5} y={24 + sink} width="5" height="6" fill={hot ? C.tip : C.tip} />
      <ellipse cx={x} cy={40 + sink} rx="5" ry="11" fill={C.float} opacity={sink > 20 ? 0.4 : 1} />
      <text x={x} y="100" fill={hot ? C.go : C.label} fontSize="8" textAnchor="middle">{label}</text>
    </g>
  )
  return (
    <svg viewBox="0 0 300 116" className="rig" role="img" aria-label="What a bite looks like">
      <text x="8" y="14" fill={C.label} fontSize="9" letterSpacing="1">READING THE FLOAT — STRIKE WHEN IT GOES UNDER</text>
      <line x1="0" y1="34" x2="300" y2="34" stroke={C.water} strokeWidth="1" strokeDasharray="4 3" />
      <Float x={48} sink={0} label="set — waiting" />
      <Float x={120} sink={6} label="dips — get ready" />
      <Float x={192} sink={14} label="sliding away" />
      <Float x={262} sink={30} label="GONE — strike!" hot />
    </svg>
  )
}
