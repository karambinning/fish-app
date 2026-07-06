import { useState } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import { scoreConditions, windDir } from '../../hooks/useWeather.js'
import species from '../../data/species.json'
import spots from '../../data/spots.json'

// WATERSIDE MODE — stripped-down, high-contrast, one-handed use AT the bank.
// No 3D, no animations, no heavy modules. Five cards: depth guide, species
// quick-ref, live conditions, your spot, one-tap catch log. Works offline.
const COLUMN = {
  perch: 'On / near the bottom, in slack water — perch ambush from the calm side.',
  roach: 'Mid-water to bottom, close in along the near shelf.',
  rudd: 'Top and mid-water — they take bait on the drop near the surface.',
  gudgeon: 'Hard on the bottom over gravel.',
  tench: 'On the bottom, in/near weed and margins at first light.',
  bream: 'On the bottom in deeper, slower water.',
  chub: 'Tight to cover — trees, undercuts; mid to bottom.',
  barbel: 'Hard on the bottom in flowing water over gravel.',
  'common-carp': 'Margins, surface in warm sun, or rooting the bottom.',
  pike: 'Weed-bed edges and drop-offs — ambush predator.',
}
const QUICK = ['perch', 'roach', 'gudgeon', 'rudd', 'tench', 'common-carp']

export default function Waterside({ onExit, weather, river }) {
  const [catches, setCatches] = useLocalStorage('fish.catches', [])
  const [session] = useLocalStorage('fish.session', null)
  const [pickSp, setPickSp] = useState('perch')
  const [spotId, setSpotId] = useState(session?.spot || 'loughborough-canal-basin')
  const [flash, setFlash] = useState(null)

  const sp = species.find((s) => s.id === pickSp)
  const spot = spots.find((s) => s.id === spotId) || spots[0]
  const cond = scoreConditions(weather)
  const today = new Date().toISOString().slice(0, 10)
  const todayCount = catches.filter((c) => c.date === today).length

  const log = (sid) => {
    const name = species.find((s) => s.id === sid)?.commonName || sid
    setCatches((l) => [{ id: Date.now(), t: Date.now(), date: today, species: sid, weight: '', location: spotId, bait: 'Maggot', method: 'Float', notes: `Waterside @ ${spot?.name || ''}` }, ...l])
    setFlash(`✓ Logged ${name} — ${todayCount + 1} today`)
    setTimeout(() => setFlash(null), 2200)
  }

  return (
    <div className="ws">
      <div className="ws-top">
        <div className="t">AT THE WATER<small>FISH · BANKSIDE MODE</small></div>
        <button className="ws-exit" onClick={onExit}>✕ Exit</button>
      </div>

      <div className="ws-body">
        {flash && <div className="ws-flash">{flash}</div>}

        {/* 1 · DEPTH GUIDE */}
        <div className="ws-card">
          <h3 className="a">① Depth guide</h3>
          <div className="ws-lead">Not catching? <span style={{ color: '#ffd23f' }}>Go 6 inches deeper.</span></div>
          <div className="ws-sub">Fish are almost always deeper than you think. Slide the float up to fish deeper, wait 10 min, repeat until you find them. <b style={{ color: '#fff' }}>Shallow = nothing. Deeper = fish.</b></div>
        </div>

        {/* 2 · SPECIES QUICK CARD */}
        <div className="ws-card">
          <h3>② Species quick-ref</h3>
          <div className="ws-grid three" style={{ marginBottom: 12 }}>
            {QUICK.map((id) => (
              <button key={id} className={`ws-btn ${pickSp === id ? 'on' : ''}`} onClick={() => setPickSp(id)}>{species.find((s) => s.id === id)?.commonName}</button>
            ))}
          </div>
          <div className="ws-kv"><span className="k">Best bait</span><span className="v">{sp.angling.bestBait.split(';')[0].split(',')[0]}</span></div>
          <div className="ws-kv"><span className="k">Where</span><span className="v" style={{ maxWidth: '62%', textAlign: 'right' }}>{sp.angling.bestWater}</span></div>
          <div className="ws-kv"><span className="k">In the water</span><span className="v" style={{ maxWidth: '62%', textAlign: 'right', fontWeight: 600 }}>{COLUMN[pickSp]}</span></div>
        </div>

        {/* 3 · CURRENT CONDITIONS */}
        <div className="ws-card">
          <h3 className="g">③ Conditions now</h3>
          {weather?.loading ? <div className="ws-sub">Loading…</div> : cond && weather?.current ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div className="ws-big">{cond.score}<span style={{ fontSize: 18, color: '#6fae8e' }}>/10</span></div>
                <div className="ws-lead" style={{ fontSize: 20 }}>{cond.verdict}</div>
              </div>
              <div className="ws-kv" style={{ marginTop: 10 }}><span className="k">Temp / Wind</span><span className="v">{Math.round(weather.current.temperature_2m)}°C · {Math.round(weather.current.wind_speed_10m)}mph {windDir(weather.current.wind_direction_10m)}</span></div>
              <div className="ws-kv"><span className="k">Pressure</span><span className="v">{Math.round(weather.current.surface_pressure)} hPa {weather.trend ? (weather.trend.dir === 'rising' ? '↑' : weather.trend.dir === 'falling' ? '↓' : '→') : ''}</span></div>
              {river?.state && <div className="ws-kv"><span className="k">River Soar</span><span className="v">{river.state}{river.level != null ? ` · ${river.level.toFixed(2)}m` : ''}</span></div>}
            </>
          ) : <div className="ws-sub">Conditions offline — for small fish on a float, any mild settled day is worth a go.</div>}
        </div>

        {/* 4 · MY SPOT */}
        <div className="ws-card">
          <h3>④ My spot</h3>
          <select className="fld" value={spotId} onChange={(e) => setSpotId(e.target.value)} style={{ fontSize: 16, padding: '12px', marginBottom: 12, background: '#0a1c2c', borderColor: '#356a86', color: '#fff' }}>
            {spots.map((s) => <option key={s.id} value={s.id}>{s.name}{s.verified ? ' ✓' : ''}</option>)}
          </select>
          <div className="ws-sub" style={{ color: '#dcebf5', fontSize: 15 }}>{spot.notes}</div>
          {spot.catchHistory?.length > 0 && (
            <div className="ws-kv" style={{ marginTop: 10 }}><span className="k">Last result</span><span className="v">{spot.catchHistory[0].catch}</span></div>
          )}
        </div>

        {/* 5 · LOG CATCH */}
        <div className="ws-card">
          <h3 className="g">⑤ Log a catch <span style={{ color: '#6fae8e', fontWeight: 400 }}>· {todayCount} today</span></h3>
          <div className="ws-grid three">
            {QUICK.map((id) => (
              <button key={id} className="ws-btn" style={{ borderColor: 'var(--green)', color: '#aaffd5' }} onClick={() => log(id)}>＋ {species.find((s) => s.id === id)?.commonName}</button>
            ))}
          </div>
          <div className="ws-sub" style={{ marginTop: 10 }}>One tap = logged instantly to your journal &amp; progression.</div>
        </div>
      </div>
    </div>
  )
}
