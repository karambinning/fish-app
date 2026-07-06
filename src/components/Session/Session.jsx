import { useState, useEffect, useRef } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import species from '../../data/species.json'
import spots from '../../data/spots.json'

const fmtDur = (ms) => {
  const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60)
  return `${h > 0 ? h + 'h ' : ''}${m}m`
}
const STEPS = [
  'Tackle up: float rig, depth set so the bait just touches bottom',
  'Bait up: 1–2 maggots on the hook through the fat end',
  'Drop in along the near margin, feed a few maggots',
  'Watch the float — strike when it goes under',
]
const FIRST30 = [
  ['0–5 min', 'Set up. Plumb the depth in the margin so only the float tip shows.'],
  ['5–8 min', 'Feed ~10 maggots to ONE spot, tight to the far bank / reeds / a boat.'],
  ['8–10 min', 'Lower 2 maggots in on that spot, tighten the line.'],
  ['10–25 min', 'Feed ~6 maggots every 2–3 min. Strike when the float goes under. Bite expected within 20 min.'],
  ['25–30 min', 'No joy? Shallow up 30 cm, single maggot, smaller hook, or move 2 pegs.'],
]

export default function Session({ onNavigate }) {
  const [catches, setCatches] = useLocalStorage('fish.catches', [])
  const [active, setActive] = useLocalStorage('fish.session', null) // {start, spot, count}
  const [, force] = useState(0)
  const [logging, setLogging] = useState(false)
  const [pick, setPick] = useState('roach')
  const tick = useRef()

  useEffect(() => {
    if (active) { tick.current = setInterval(() => force((n) => n + 1), 1000 * 30); return () => clearInterval(tick.current) }
  }, [active])

  const start = (spot) => setActive({ start: Date.now(), spot, count: 0 })
  const sessionCatches = catches.filter((c) => active && c.t && c.t >= active.start)

  const logFish = () => {
    const sp = spots.find((s) => s.id === active.spot)
    setCatches((l) => [{ id: Date.now(), t: Date.now(), date: new Date().toISOString().slice(0, 10), species: pick, location: active.spot, weight: '', bait: 'Maggot', method: 'Float', notes: `Session @ ${sp?.name || ''}` }, ...l])
    setLogging(false)
  }
  const end = () => { setActive(null) }

  if (!active) {
    return (
      <div className="page">
        <div className="kicker">KAMPING ▸ FISH ▸ ON THE BANK</div>
        <h1 className="h1">LIVE SESSION</h1>
        <p className="lead">Start a session when you arrive at the water. The app becomes your bankside companion — a timer, the method, and one-tap catch logging that feeds your journal and progression.</p>
        <div className="panel green">
          <div className="panel-h"><span className="ico">▶</span><span className="ttl green">Start a session</span></div>
          <p className="prose" style={{ marginBottom: 10 }}>Where are you fishing?</p>
          {spots.filter((s) => s.difficulty === 'Beginner').map((s) => (
            <button key={s.id} className="spot beginner" onClick={() => start(s.id)}>
              <div className="spot-pin">📍</div>
              <div className="spot-i"><div className="spot-n">{s.name}</div><div className="spot-w">{s.water}</div></div>
              <span className="spot-arrow">▶</span>
            </button>
          ))}
          <details style={{ marginTop: 8 }}>
            <summary style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: 1, cursor: 'pointer' }}>OTHER VENUES</summary>
            {spots.filter((s) => s.difficulty !== 'Beginner').map((s) => (
              <button key={s.id} className="spot" onClick={() => start(s.id)} style={{ marginTop: 8 }}>
                <div className="spot-pin">📍</div><div className="spot-i"><div className="spot-n">{s.name}</div></div><span className="spot-arrow">▶</span>
              </button>
            ))}
          </details>
        </div>
      </div>
    )
  }

  const spot = spots.find((s) => s.id === active.spot)
  const now = Date.now()
  const elapsed = now - active.start
  const hours = elapsed / 3600000
  const rate = sessionCatches.length > 0 && hours > 0 ? sessionCatches.length / hours : 0
  const speciesThis = [...new Set(sessionCatches.map((c) => c.species))]
  const sinceLast = sessionCatches[0]?.t ? now - sessionCatches[0].t : null
  const counts = sessionCatches.reduce((m, c) => ({ ...m, [c.species]: (m[c.species] || 0) + 1 }), {})
  const mins = (ms) => Math.floor(ms / 60000)

  let nudge = null
  if (sessionCatches.length === 0 && mins(elapsed) >= 20) nudge = { c: 'amber', t: `${mins(elapsed)} min in, no bites — change the depth, feed up, or move a couple of pegs. Persistence catches fish.` }
  else if (sinceLast != null && mins(sinceLast) >= 15) nudge = { c: 'amber', t: `${mins(sinceLast)} min since the last bite — top up the feed, try a single maggot or a smaller hook.` }
  else if (sinceLast != null && mins(sinceLast) < 2) nudge = { c: 'green', t: 'Fish are feeding — keep the bait going in, little and often!' }
  else if (sessionCatches.length >= 10) nudge = { c: 'green', t: 'Double figures! 🔥 A proper session.' }
  else if (sessionCatches.length >= 5) nudge = { c: 'green', t: 'Five in — cracking going. Keep the rhythm.' }

  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ SESSION LIVE</div>
      <h1 className="h1">ON THE BANK</h1>

      <div className="panel green">
        <div className="panel-h"><span className="ico">⏱</span><span className="ttl green">{spot?.name}</span><span className="meta">{fmtDur(Date.now() - active.start)}</span></div>
        <div className="verdict">
          <div className="score-ring" style={{ borderColor: 'var(--green)' }}><span className="n" style={{ color: 'var(--green)' }}>{sessionCatches.length}</span><span className="d">FISH</span></div>
          <div>
            <div className="display" style={{ fontSize: 24, color: 'var(--text)' }}>{sessionCatches.length === 0 ? 'FIRST FISH AWAITS' : sessionCatches.length === 1 ? 'OFF THE MARK! 🎣' : 'ON A ROLL'}</div>
            <div className="prose" style={{ fontSize: 12, marginTop: 4 }}>Started {new Date(active.start).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-h"><span className="ico">📊</span><span className="ttl cyan">Session stats</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 9, marginBottom: counts && Object.keys(counts).length ? 12 : 0 }}>
          {[['Rate', rate > 0 ? `${rate.toFixed(1)}/hr` : '—'], ['Species', speciesThis.length || '—'], ['Last fish', sinceLast == null ? '—' : mins(sinceLast) < 1 ? 'just now' : `${mins(sinceLast)}m ago`]].map(([k, v]) => (
            <div key={k} style={{ textAlign: 'center', border: '1px solid var(--border)', padding: '9px 4px' }}>
              <div className="display" style={{ fontSize: 22, color: 'var(--cyan)' }}>{v}</div>
              <div style={{ fontSize: 8, letterSpacing: 1.5, color: 'var(--text-3)', textTransform: 'uppercase' }}>{k}</div>
            </div>
          ))}
        </div>
        {Object.keys(counts).length > 0 && (
          <div className="chiprow">
            {Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([sid, n]) => <span key={sid} className="pill green">{species.find((s) => s.id === sid)?.commonName} ×{n}</span>)}
          </div>
        )}
        {nudge && <div className={`notice ${nudge.c}`} style={{ marginTop: 12, marginBottom: 0 }}>{nudge.t}</div>}
      </div>

      {!logging ? (
        <button className="cta block" style={{ marginBottom: 13 }} onClick={() => setLogging(true)}>🐟 I caught one!</button>
      ) : (
        <div className="panel">
          <div className="panel-h"><span className="ico">🐟</span><span className="ttl cyan">What did you catch?</span></div>
          <div className="chiprow" style={{ marginBottom: 10 }}>
            {species.map((s) => <button key={s.id} className={`pill ${pick === s.id ? 'green' : ''}`} onClick={() => setPick(s.id)}>{s.commonName}</button>)}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="cta" onClick={logFish}>Log it</button>
            <button className="cta ghost" onClick={() => setLogging(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="panel">
        <div className="panel-h"><span className="ico">✅</span><span className="ttl cyan">The method</span></div>
        {STEPS.map((s, i) => <div className="rm" key={i}><span className="st" style={{ borderColor: '#1e3c58', color: 'var(--cyan)' }}>{i + 1}</span>{s}</div>)}
      </div>

      <div className="panel blue">
        <div className="panel-h"><span className="ico">⏱</span><span className="ttl blue">First 30 minutes</span></div>
        {FIRST30.map(([t, d]) => (
          <div className="trow" key={t}><div className="tval" style={{ minWidth: 62, textAlign: 'left', color: 'var(--blue)' }}>{t}</div><div className="tlead"><div className="tdesc" style={{ fontSize: 11.5 }}>{d}</div></div></div>
        ))}
      </div>

      <div className="notice amber">No bites in 20 min? Move along a couple of pegs, change the depth, feed a few more maggots, or go a hook size smaller. Persistence is the whole game.</div>

      {sessionCatches.length > 0 && (
        <div className="panel green">
          <div className="panel-h"><span className="ico">📋</span><span className="ttl green">This session</span></div>
          {sessionCatches.map((c) => <div className="rm" key={c.id}>🐟 {species.find((s) => s.id === c.species)?.commonName} · {new Date(c.t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div>)}
        </div>
      )}

      <div style={{ display: 'flex', gap: 10 }}>
        <button className="cta ghost" onClick={() => onNavigate('progress')}>View progression →</button>
        <button className="cta" style={{ background: 'var(--red)', borderColor: 'var(--red)', color: '#fff' }} onClick={end}>End session</button>
      </div>
    </div>
  )
}
