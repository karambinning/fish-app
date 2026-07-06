import { useState, useEffect } from 'react'

// Live River Soar level + flow from the Environment Agency flood-monitoring
// API (open data, no key). Pillings Lock gauge (4093), between Loughborough
// and Barrow-on-Soar. Typical stage range ~0.94–1.14 mASD.
const STATION = '4093'
const TYP_LOW = 0.935
const TYP_HIGH = 1.144

export function useRiver() {
  const [r, setR] = useState({ loading: true, level: null, flow: null, state: null, note: null })

  useEffect(() => {
    let alive = true
    fetch(`https://environment.data.gov.uk/flood-monitoring/id/stations/${STATION}/readings?latest`)
      .then((res) => (res.ok ? res.json() : null))
      .then((j) => {
        if (!alive || !j) throw new Error('no data')
        let level = null, flow = null
        for (const it of j.items || []) {
          const m = (it.measure || '')
          if (m.includes('level-stage')) level = it.value
          if (m.includes('flow')) flow = it.value
        }
        let state = 'NORMAL', note = 'Water at a normal height — fish the float for silverfish; standard baits and lines.'
        if (level != null) {
          if (level < TYP_LOW) { state = 'LOW & CLEAR'; note = 'Low, clear water — fish fine lines, small hooks and feed sparingly. Fish sit tight to cover.' }
          else if (level > TYP_HIGH) { state = 'HIGH & COLOURED'; note = 'Extra water with colour — prime for chub & barbel on bigger baits (meat/pellet). Find the slacks out of the main flow.' }
        }
        setR({ loading: false, level, flow, state, note })
      })
      .catch(() => { if (alive) setR({ loading: false, level: null, flow: null, state: null, note: null }) })
    return () => { alive = false }
  }, [])

  return r
}
