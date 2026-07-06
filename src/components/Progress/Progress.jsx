import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import { computeProgress, RANKS } from '../../lib/progress.js'
import species from '../../data/species.json'

export default function Progress({ onNavigate }) {
  const [catches] = useLocalStorage('fish.catches', [])
  const [academy] = useLocalStorage('fish.academy', {})
  const [steps] = useLocalStorage('fish.today.steps', {})
  const p = computeProgress(catches, academy, steps)
  const caught = new Set(p.caughtIds)

  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ JOURNEY</div>
      <h1 className="h1">ANGLER PROGRESSION</h1>
      <p className="lead">Your journey from first cast to Soar Master. Everything you do — catches, lessons, sessions — earns XP and unlocks milestones. All tracked on this device.</p>

      {/* RANK */}
      <div className="panel">
        <div className="panel-h"><span className="ico">★</span><span className="ttl cyan">Current rank</span><span className="meta">{p.xp} XP{p.todayXp ? ` · +${p.todayXp} TODAY` : ''}</span></div>
        <div className="display" style={{ fontSize: 40, color: 'var(--cyan)', lineHeight: 1, textShadow: '0 0 14px rgba(0,212,255,0.4)' }}>{p.rank.name}</div>
        <div style={{ marginTop: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, letterSpacing: 1, color: 'var(--text-3)', marginBottom: 5 }}>
            <span>RANK {p.rankIdx + 1}/{RANKS.length}</span>
            <span>{p.next ? `${p.xpToNext} XP TO ${p.next.name.toUpperCase()}` : 'MAX RANK'}</span>
          </div>
          <div className="bar" style={{ height: 8 }}><span style={{ width: `${p.pctToNext}%` }} /></div>
        </div>
      </div>

      {/* STATS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 13 }}>
        {[
          ['Catches', p.totalCatches],
          ['Species', `${p.caughtIds.length}/${p.totalSpecies}`],
          ['Sessions', p.sessions],
          ['Today', p.todayCatches],
          ['Streak', p.streak ? `${p.streak}d` : '—'],
          ['Biggest', p.biggest?.weight || '—'],
        ].map(([k, v]) => (
          <div key={k} className="panel" style={{ margin: 0, textAlign: 'center', borderTopColor: 'var(--green)' }}>
            <div className="display" style={{ fontSize: 26, color: 'var(--green)' }}>{v}</div>
            <div style={{ fontSize: 8.5, letterSpacing: 1.5, color: 'var(--text-3)', textTransform: 'uppercase' }}>{k}</div>
          </div>
        ))}
      </div>

      {/* SPECIES COLLECTION */}
      <div className="panel green">
        <div className="panel-h"><span className="ico">🐟</span><span className="ttl green">Species collection</span><span className="meta">{p.caughtIds.length}/{p.totalSpecies}</span></div>
        <div className="grid">
          {species.map((s) => {
            const got = caught.has(s.id)
            return (
              <button key={s.id} className="fcard" onClick={() => onNavigate('library')} style={{ opacity: got ? 1 : 0.4, borderTopColor: got ? 'var(--green)' : 'var(--border)' }}>
                <div className="fcard-thumb" style={{ height: 56, background: got ? `radial-gradient(120% 120% at 50% 0%, ${s.palette.back}55, transparent 70%)` : 'transparent' }}>
                  <span style={{ fontSize: 22, filter: got ? 'none' : 'grayscale(1)' }}>{got ? '✓' : '🔒'}</span>
                </div>
                <div className="fcard-b" style={{ padding: '7px 9px' }}>
                  <div className="fcard-name" style={{ fontSize: 11 }}>{s.commonName}</div>
                  {got && <div className="fcard-latin" style={{ fontSize: 9.5, fontStyle: 'normal', color: 'var(--green)' }}>×{p.speciesStats[s.id]?.count || 1}{p.speciesStats[s.id]?.pb ? ` · PB ${p.speciesStats[s.id].pb}` : ''}</div>}
                </div>
              </button>
            )
          })}
        </div>
        {p.caughtIds.length === 0 && <p className="prose" style={{ marginTop: 10 }}>Catch and log a fish to start your collection.</p>}
      </div>

      {/* NEXT GOALS */}
      {p.goals.length > 0 && (
        <div className="panel amber">
          <div className="panel-h"><span className="ico">🎯</span><span className="ttl amber">Next goals</span></div>
          {p.goals.map((g) => <div className="rm" key={g.id}><span className="st partial">{g.xp}</span>{g.label}</div>)}
        </div>
      )}

      {/* MILESTONES */}
      <div className="panel">
        <div className="panel-h"><span className="ico">🏅</span><span className="ttl cyan">Milestones</span></div>
        {p.milestones.map((m) => (
          <div className="rm" key={m.id}>
            <span className="st" style={{ color: m.done ? 'var(--green)' : 'var(--faint)', borderColor: m.done ? '#0a5a3a' : '#2a4358' }}>{m.done ? 'DONE' : 'LOCKED'}</span>
            <span style={{ color: m.done ? 'var(--text)' : 'var(--text-3)' }}>{m.label}</span>
            <span style={{ marginLeft: 'auto', fontSize: 9, color: 'var(--text-3)' }}>{m.xp}</span>
          </div>
        ))}
      </div>

      <button className="cta block" onClick={() => onNavigate('catch')}>＋ Log a catch</button>
    </div>
  )
}
