import { useWeather, scoreConditions, scoreHour, weatherWord, weatherIcon, windDir, fmtTime } from '../../hooks/useWeather.js'
import species from '../../data/species.json'

// Which species are realistically catchable given today's temperature.
function targetsFor(tempC) {
  if (tempC == null) return species.slice(0, 4)
  if (tempC < 6) return species.filter((s) => ['roach', 'perch', 'pike', 'chub'].includes(s.id))
  if (tempC > 24) return species.filter((s) => ['common-carp', 'tench', 'rudd', 'bream'].includes(s.id))
  return species.filter((s) => ['roach', 'perch', 'tench', 'bream', 'chub', 'rudd'].includes(s.id))
}

export default function Conditions({ river }) {
  const w = useWeather()
  const s = scoreConditions(w)

  const hourly = w.hourly || []
  const scores = hourly.map((h) => scoreHour(h, w.trend?.dir))
  let outlook = null
  if (scores.length > 1) {
    const nowS = scores[0]
    let bestI = 0
    for (let i = 1; i < scores.length; i++) if (scores[i] > scores[bestI]) bestI = i
    const laterSlice = scores.slice(1, Math.min(scores.length, 4))
    const laterAvg = laterSlice.reduce((a, b) => a + b, 0) / Math.max(1, laterSlice.length)
    const dir = laterAvg > nowS + 0.5 ? 'improving — it gets better over the next few hours'
      : laterAvg < nowS - 0.5 ? 'easing off — fish sooner rather than later'
        : 'steady through the next few hours'
    outlook = { dir, best: bestI > 0 ? hourly[bestI] : null, bestS: scores[bestI] }
  }

  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ ENGINE</div>
      <h1 className="h1">CONDITIONS</h1>
      <p className="lead">Live weather for Loughborough (River Soar) via Open-Meteo, turned into a fishing forecast. Pressure trend matters most — a falling or settled glass usually means feeding fish.</p>

      {w.loading && <div className="panel"><div className="loader">READING LIVE FEED…</div></div>}

      {w.error && (
        <div className="notice amber">Weather feed unavailable right now. The rules of thumb below still apply.</div>
      )}

      {s && w.current && (
        <>
          <div className="panel">
            <div className="panel-h"><span className="ico">📡</span><span className="ttl cyan">Forecast score</span></div>
            <div className="verdict">
              <div className="score-ring" style={{ borderColor: s.score >= 8 ? 'var(--green)' : s.score >= 6 ? 'var(--cyan)' : s.score >= 4 ? 'var(--amber)' : 'var(--red)' }}>
                <span className="n">{s.score}</span><span className="d">/ 10</span>
              </div>
              <div className="display" style={{ fontSize: 28 }}>{s.verdict}</div>
            </div>
            <div style={{ marginTop: 12 }}>
              {s.notes.map((n, i) => <div key={i} className="prose" style={{ fontSize: 12, padding: '5px 0' }}>› {n}</div>)}
            </div>
          </div>

          <div className="panel">
            <div className="panel-h"><span className="ico">🌡</span><span className="ttl cyan">Now</span></div>
            <div className="kv"><span className="k">Sky</span><span className="v">{weatherIcon(w.current.weather_code)} {weatherWord(w.current.weather_code)}</span></div>
            <div className="kv"><span className="k">Air temperature</span><span className="v">{Math.round(w.current.temperature_2m)}°C (feels {Math.round(w.current.apparent_temperature)}°C)</span></div>
            <div className="kv"><span className="k">Wind</span><span className="v">{Math.round(w.current.wind_speed_10m)} mph {windDir(w.current.wind_direction_10m)}</span></div>
            <div className="kv"><span className="k">Pressure</span><span className="v">{Math.round(w.current.surface_pressure)} hPa {w.trend && (w.trend.dir === 'rising' ? '↑ rising' : w.trend.dir === 'falling' ? '↓ falling' : '→ steady')}</span></div>
            <div className="kv"><span className="k">Cloud cover</span><span className="v">{w.current.cloud_cover}%</span></div>
            <div className="kv"><span className="k">Precipitation</span><span className="v">{w.current.precipitation} mm</span></div>
            {w.sun && <div className="kv"><span className="k">Daylight</span><span className="v">{fmtTime(w.sun.sunrise)} – {fmtTime(w.sun.sunset)}</span></div>}
          </div>

          <div className="panel green">
            <div className="panel-h"><span className="ico">🎯</span><span className="ttl green">Target today</span></div>
            <p className="prose" style={{ marginBottom: 10 }}>Given {Math.round(w.current.temperature_2m)}°C, these species are most likely to feed:</p>
            <div className="chiprow">
              {targetsFor(w.current.temperature_2m).map((sp) => <span key={sp.id} className="pill green">{sp.commonName}</span>)}
            </div>
          </div>
        </>
      )}

      {w.sun && (
        <div className="panel green">
          <div className="panel-h"><span className="ico">🌅</span><span className="ttl green">Best bite windows today</span></div>
          <div className="kv"><span className="k">Dawn — prime</span><span className="v green">{fmtTime(w.sun.sunrise)} – {fmtTime(new Date(new Date(w.sun.sunrise).getTime() + 2 * 3600e3))}</span></div>
          <div className="kv"><span className="k">Dusk — prime</span><span className="v green">{fmtTime(new Date(new Date(w.sun.sunset).getTime() - 2 * 3600e3))} – {fmtTime(w.sun.sunset)}</span></div>
          <p className="prose" style={{ marginTop: 9 }}>The first and last two hours of light are the strongest feeding spells for most coarse fish — low light gives them confidence to come into the margins and shallows. Overcast days can fish well all through.</p>
        </div>
      )}

      {hourly.length > 1 && (
        <div className="panel">
          <div className="panel-h"><span className="ico">⏳</span><span className="ttl cyan">Hourly outlook</span><span className="meta">NEXT {hourly.length - 1}H</span></div>
          <div className="scroll-x" style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4 }}>
            {hourly.map((h, i) => {
              const sc = scores[i]
              const c = sc >= 8 ? 'var(--green)' : sc >= 6 ? 'var(--cyan)' : sc >= 4 ? 'var(--amber)' : 'var(--red)'
              return (
                <div key={i} style={{ flex: '0 0 auto', textAlign: 'center', border: `1px solid ${i === 0 ? 'var(--cyan)' : 'var(--border)'}`, padding: '7px 8px', minWidth: 52 }}>
                  <div style={{ fontSize: 9, letterSpacing: 1, color: 'var(--text-3)' }}>{i === 0 ? 'NOW' : fmtTime(h.time)}</div>
                  <div className="display" style={{ fontSize: 18, color: c, lineHeight: 1.1 }}>{sc}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.2 }}>{weatherIcon(h.code)}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-2)' }}>{Math.round(h.temp)}°</div>
                  <div style={{ fontSize: 8, color: 'var(--text-3)' }}>{Math.round(h.wind)}mph</div>
                  {h.precip > 0.1 && <div style={{ fontSize: 8, color: 'var(--blue)' }}>{h.precip.toFixed(1)}mm</div>}
                </div>
              )
            })}
          </div>
          {outlook && (
            <p className="prose" style={{ marginTop: 11, fontSize: 12 }}>
              Conditions are <b>{outlook.dir}</b>.{outlook.best ? ` Best window ahead looks like ~${fmtTime(outlook.best.time)} (${outlook.bestS}/10).` : ' Now is as good as it gets today — get the bait in.'}
            </p>
          )}
        </div>
      )}

      {river && (river.state || river.loading) && (
        <div className="panel blue">
          <div className="panel-h"><span className="ico">🌊</span><span className="ttl blue">River Soar level</span><span className="meta">EA · PILLINGS LOCK</span></div>
          {river.loading ? <div className="loader">READING GAUGE…</div> : (
            <>
              <div className="kv"><span className="k">State</span><span className="v cyan">{river.state}</span></div>
              {river.level != null && <div className="kv"><span className="k">Stage height</span><span className="v">{river.level.toFixed(2)} m</span></div>}
              {river.flow != null && <div className="kv"><span className="k">Flow</span><span className="v">{river.flow.toFixed(1)} m³/s</span></div>}
              <p className="prose" style={{ marginTop: 8 }}>{river.note}</p>
            </>
          )}
        </div>
      )}

      <div className="panel amber">
        <div className="panel-h"><span className="ico">📈</span><span className="ttl amber">Reading the conditions</span></div>
        <div className="bio"><div className="l">Pressure</div><div className="t">Falling pressure ahead of a front often triggers a feeding spell. A steady, settled glass is reliable. A sharp rise after high pressure is usually the hardest.</div></div>
        <div className="bio"><div className="l">Temperature</div><div className="t">Coarse fish are cold-blooded — in winter they barely move, so fish slow with tiny baits. 12–20°C is prime for roach, perch and tench.</div></div>
        <div className="bio"><div className="l">Wind & cloud</div><div className="t">A light ripple and overcast sky give fish confidence near the surface and margins. Bright, flat-calm "bluebird" days push fish deep and spooky.</div></div>
        <div className="bio"><div className="l">Water colour</div><div className="t">A tinge of colour after rain switches fish on; gin-clear water means fish fine and far back.</div></div>
      </div>
    </div>
  )
}
