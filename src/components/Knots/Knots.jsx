const C = { line: '#9abcd4', hook: '#eef6ff', accent: '#00d4ff', good: '#00ff88', label: '#5a7898' }

function LoopToLoop() {
  return (
    <svg viewBox="0 0 300 90" className="rig" role="img" aria-label="Loop to loop connection">
      <text x="8" y="14" fill={C.label} fontSize="9" letterSpacing="1">LOOP-TO-LOOP — JOIN HOOKLENGTH TO MAIN LINE</text>
      {/* main line loop */}
      <path d="M20 50 q40 -22 80 0" fill="none" stroke={C.line} strokeWidth="2" />
      <ellipse cx="100" cy="50" rx="16" ry="11" fill="none" stroke={C.line} strokeWidth="2" />
      <text x="40" y="80" fill={C.label} fontSize="8">main line loop</text>
      {/* hooklength loop threaded */}
      <ellipse cx="128" cy="50" rx="16" ry="11" fill="none" stroke={C.good} strokeWidth="2" />
      <path d="M144 50 q60 18 130 0" fill="none" stroke={C.good} strokeWidth="2" />
      <circle cx="280" cy="55" r="3" fill="#c08a44" />
      <text x="210" y="80" fill={C.label} fontSize="8">hooklength → hook</text>
      <text x="118" y="30" fill={C.accent} fontSize="8">pass hook through</text>
    </svg>
  )
}

function HookKnot() {
  return (
    <svg viewBox="0 0 300 96" className="rig" role="img" aria-label="Hook knot">
      <text x="8" y="14" fill={C.label} fontSize="9" letterSpacing="1">GRINNER / UNI KNOT — TIE LINE TO A HOOK</text>
      <line x1="20" y1="48" x2="210" y2="48" stroke={C.line} strokeWidth="2" />
      {/* coils */}
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={150 + i * 16} cy="48" rx="8" ry="13" fill="none" stroke={C.accent} strokeWidth="1.6" />)}
      {/* hook */}
      <path d="M210 48 q26 0 26 20 q0 16 -16 16 q-12 0 -12 -10" fill="none" stroke={C.hook} strokeWidth="2" />
      <path d="M208 64 l-4 -8 l8 0 z" fill={C.hook} />
      <text x="120" y="86" fill={C.label} fontSize="8">4–5 wraps, moisten, pull tight, trim tag</text>
    </svg>
  )
}

const KNOTS = [
  {
    name: 'Loop-to-loop',
    use: 'The easiest join of all — attach a shop-bought hooklength (hooks-to-nylon) to your main line. No real knot needed.',
    diagram: <LoopToLoop />,
    steps: ['Make (or use the ready-made) small loop in the end of your main line.', 'Pass the hooklength loop through the main-line loop.', 'Thread the hook end through the hooklength loop and pull — they cinch together neatly.', 'To change hook size, just loop on a new hooklength.'],
  },
  {
    name: 'Grinner (uni) knot',
    use: 'Tie line straight to a hook or swivel. Strong, simple, the one knot worth learning.',
    diagram: <HookKnot />,
    steps: ['Pass the line through the hook eye and double back to make a loop alongside the main line.', 'Wrap the tag end through the loop and around both lines 4–5 times.', 'Moisten it (a knot tied dry is a weak knot).', 'Pull the tag end to tighten the coils, then slide down to the eye and pull firm.', 'Trim the tag end close.'],
  },
  {
    name: 'Overhand loop',
    use: 'Make a loop in the end of your main line (for loop-to-loop). Quick and reliable.',
    diagram: null,
    steps: ['Double the line over to make a 3 cm loop.', 'Tie a simple overhand knot in the doubled line (as if tying a normal knot but with the loop).', 'Moisten and pull tight. Trim.'],
  },
]

export default function Knots() {
  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ KIT</div>
      <h1 className="h1">KNOTS</h1>
      <p className="lead">You only need two knots to fish: a <b>loop-to-loop</b> to clip on a ready-tied hook, and a <b>grinner</b> if you ever tie a hook yourself. Always wet a knot before pulling it tight.</p>

      {KNOTS.map((k) => (
        <div className="panel" key={k.name}>
          <div className="panel-h"><span className="ico">🪢</span><span className="ttl cyan">{k.name}</span></div>
          <p className="prose" style={{ marginBottom: 10 }}>{k.use}</p>
          {k.diagram && <div style={{ maxWidth: 340, margin: '0 auto 12px' }}>{k.diagram}</div>}
          <ol className="step-text" style={{ margin: 0, paddingLeft: 18 }}>
            {k.steps.map((s, i) => <li key={i} style={{ marginBottom: 6 }}>{s}</li>)}
          </ol>
        </div>
      ))}

      <div className="notice green"><b>Beginner shortcut:</b> buy <b>hooks-to-nylon</b> (ready-tied hooks) and you only ever need the loop-to-loop. Zero hook-tying required to catch your first fish.</div>
    </div>
  )
}
