// Core bottom tabs. The rest of the KAMPING·FISH modules live under MORE.
const TABS = [
  { id: 'today', label: 'TODAY', icon: '🎯' },
  { id: 'spots', label: 'SPOTS', icon: '📍' },
  { id: 'library', label: 'FISH', icon: '🐟' },
  { id: 'gear', label: 'GEAR', icon: '🎣' },
  { id: 'more', label: 'MORE', icon: '⋯' },
]
// Module ids that should keep the MORE tab highlighted.
const MORE_IDS = ['more', 'conditions', 'rules', 'academy', 'catch', 'history', 'about']

export default function Nav({ active, onChange }) {
  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav-inner">
        {TABS.map((t) => {
          const on = t.id === 'more' ? MORE_IDS.includes(active) : active === t.id
          return (
            <button key={t.id} className={`nav-btn ${on ? 'active' : ''}`} onClick={() => onChange(t.id)} aria-current={on ? 'page' : undefined}>
              <span className="icon">{t.icon}</span>
              {t.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
