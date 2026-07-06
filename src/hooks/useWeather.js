import { useState, useEffect } from 'react'

// Open-Meteo — free, no API key, CORS-enabled.
// Pulls current conditions + a short pressure history so we can read the
// pressure TREND (the single most important factor for coarse fishing).
export function useWeather(lat = 52.7721, lon = -1.2062) {
  const [data, setData] = useState({ loading: true, error: null, current: null, trend: null, hourly: [], sun: null })

  useEffect(() => {
    let alive = true
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,apparent_temperature,precipitation,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m,weather_code,is_day` +
      `&hourly=temperature_2m,surface_pressure,precipitation,cloud_cover,wind_speed_10m,wind_direction_10m,weather_code` +
      `&daily=sunrise,sunset&past_hours=6&forecast_hours=12&timezone=Europe/London&wind_speed_unit=mph`

    fetch(url)
      .then((r) => { if (!r.ok) throw new Error('weather ' + r.status); return r.json() })
      .then((j) => {
        if (!alive) return
        const H = j.hourly || {}
        const times = H.time || []
        const cur = j.current?.time || times[0]
        let nowIdx = 0
        for (let i = 0; i < times.length; i++) if (times[i] <= cur) nowIdx = i
        const at = (arr, i) => (arr ? arr[i] : null)
        const hourly = []
        for (let i = nowIdx; i < Math.min(times.length, nowIdx + 9); i++) {
          hourly.push({
            time: times[i], temp: at(H.temperature_2m, i), wind: at(H.wind_speed_10m, i), windDir: at(H.wind_direction_10m, i),
            pressure: at(H.surface_pressure, i), precip: at(H.precipitation, i), cloud: at(H.cloud_cover, i), code: at(H.weather_code, i),
          })
        }
        const pNow = at(H.surface_pressure, nowIdx), pPast = at(H.surface_pressure, Math.max(0, nowIdx - 6))
        let trend = null
        if (pNow != null && pPast != null) { const delta = pNow - pPast; trend = { delta, dir: delta > 1 ? 'rising' : delta < -1 ? 'falling' : 'steady' } }
        setData({
          loading: false, error: null, current: j.current, trend, hourly,
          sun: j.daily ? { sunrise: j.daily.sunrise?.[0], sunset: j.daily.sunset?.[0] } : null,
        })
      })
      .catch((e) => { if (alive) setData({ loading: false, error: e.message, current: null, trend: null, hourly: [], sun: null }) })

    return () => { alive = false }
  }, [lat, lon])

  return data
}

// WMO weather_code → short word + emoji for the readout.
export function weatherWord(code) {
  if (code == null) return ''
  if (code === 0) return 'Clear'
  if (code <= 2) return 'Part cloud'
  if (code === 3) return 'Overcast'
  if (code <= 48) return 'Fog'
  if (code <= 57) return 'Drizzle'
  if (code <= 67) return 'Rain'
  if (code <= 77) return 'Snow'
  if (code <= 82) return 'Showers'
  if (code <= 86) return 'Snow'
  return 'Storm'
}
export function weatherIcon(code) {
  if (code == null) return ''
  if (code === 0) return '☀'
  if (code <= 2) return '🌤'
  if (code === 3) return '☁'
  if (code <= 48) return '🌫'
  if (code <= 57) return '🌦'
  if (code <= 67) return '🌧'
  if (code <= 77) return '🌨'
  if (code <= 82) return '🌧'
  if (code <= 86) return '🌨'
  return '⛈'
}

// A lightweight per-hour bite score (1–10) for the hourly outlook.
export function scoreHour(h, trendDir) {
  if (!h) return 5
  let s = 6
  if (h.temp >= 12 && h.temp <= 22) s += 1
  else if (h.temp < 6) s -= 2
  else if (h.temp > 26) s -= 1
  if (h.wind > 22) s -= 2
  if (h.precip > 1.5) s -= 1
  if (h.cloud >= 50) s += 1
  if (trendDir === 'falling') s += 1
  else if (trendDir === 'rising') s -= 1
  return Math.max(1, Math.min(10, Math.round(s)))
}

// Translate live conditions into a beginner-friendly 1–10 "bite score"
// for small silverfish (roach/perch) — the realistic first-fish target.
export function scoreConditions(w) {
  if (!w?.current) return null
  const c = w.current
  let score = 6
  const notes = []

  // Pressure trend — biggest factor. Falling/steady-low = feeding; sharp rising after high = hard.
  if (w.trend) {
    if (w.trend.dir === 'falling') { score += 2; notes.push('Pressure falling — fish often feed hard ahead of weather.') }
    else if (w.trend.dir === 'steady') { score += 1; notes.push('Settled pressure — steady, reliable conditions.') }
    else { score -= 1; notes.push('Pressure rising — bites can be slower; fish small and patient.') }
  }

  // Temperature — cold water slows coarse fish right down.
  const t = c.temperature_2m
  if (t >= 12 && t <= 22) { score += 1; notes.push(`Mild ${Math.round(t)}°C — good for roach and perch.`) }
  else if (t < 6) { score -= 2; notes.push(`Cold ${Math.round(t)}°C — fish sluggish; fish slow and deep, small baits.`) }
  else if (t > 26) { score -= 1; notes.push(`Hot ${Math.round(t)}°C — try early morning or evening, shaded margins.`) }

  // Wind — a light ripple is good; a gale is hard for a beginner with a float.
  const wind = c.wind_speed_10m
  if (wind > 22) { score -= 2; notes.push(`Strong wind (${Math.round(wind)} mph) — hard to control a float; find a sheltered bank.`) }
  else if (wind >= 4 && wind <= 14) { notes.push(`Light breeze — a gentle ripple ("walking the dog") helps.`) }

  // Heavy rain right now makes a first session miserable; a little colour in the water is fine.
  if (c.precipitation > 1.5) { score -= 1; notes.push('Raining now — bring waterproofs; a little extra water colour can switch fish on.') }

  score = Math.max(1, Math.min(10, Math.round(score)))
  const verdict = score >= 8 ? 'GREAT DAY TO GO' : score >= 6 ? 'WORTH A GO' : score >= 4 ? 'TRICKY BUT DOABLE' : 'TOUGH TODAY'
  return { score, verdict, notes }
}

const DIRS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
export const windDir = (deg) => (deg == null ? '—' : DIRS[Math.round(deg / 45) % 8])
export const fmtTime = (iso) => (iso ? new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '—')
