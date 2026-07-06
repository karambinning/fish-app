const ITEMS = [
  { id: 'conditions', icon: '📡', label: 'Conditions', desc: 'Live weather & fishing forecast score', status: 'live' },
  { id: 'rules', icon: '⚖', label: 'Rules & Licence', desc: 'Rod licence, close seasons, byelaws', status: 'live' },
  { id: 'academy', icon: '🎓', label: 'Academy', desc: 'Learn to fish — 5 levels, beginner to scientific', status: 'live' },
  { id: 'catch', icon: '🪝', label: 'Catch Log', desc: 'Record catches, track your personal bests', status: 'live' },
  { id: 'history', icon: '📜', label: 'History & Heritage', desc: 'Fishing from 40,000 BCE to the River Soar', status: 'live' },
  { id: 'about', icon: '⛺', label: 'About', desc: 'FISH within KAMPING · data & credits', status: 'live' },
]

export default function More({ onNavigate }) {
  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH</div>
      <h1 className="h1">ALL MODULES</h1>
      <p className="lead">The full FISH toolkit. Everything works offline once loaded — no account, no tracking.</p>
      {ITEMS.map((it) => (
        <button key={it.id} className="spot" onClick={() => onNavigate(it.id)}>
          <div className="spot-pin">{it.icon}</div>
          <div className="spot-i">
            <div className="spot-n">{it.label}</div>
            <div className="spot-w">{it.desc}</div>
          </div>
          <span className="rm" style={{ border: 'none', padding: 0 }}><span className="st live">LIVE</span></span>
          <span className="spot-arrow">›</span>
        </button>
      ))}
    </div>
  )
}
