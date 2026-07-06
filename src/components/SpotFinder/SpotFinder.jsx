import { useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import spots from '../../data/spots.json'
import SpotDetail from './SpotDetail.jsx'
import { riverSeason, spotOpen, SPOT_TYPE } from '../../lib/season.js'

const DIFF_COLOUR = { Beginner: '#4ade80', Intermediate: '#fbbf24', Advanced: '#fb7185' }
const RANK = { Beginner: 0, Intermediate: 1, Advanced: 2 }

// distance in miles between two lat/lon points
function miles(a, b) {
  const R = 3959, toRad = (d) => (d * Math.PI) / 180
  const dLat = toRad(b[0] - a[0]), dLon = toRad(b[1] - a[1])
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))
}

// flies the map to the user's GPS position when the nonce changes
function FlyToMe({ geo, nonce }) {
  const map = useMap()
  const [last, setLast] = useState(0)
  if (nonce !== last && geo?.lat != null) { setLast(nonce); map.flyTo([geo.lat, geo.lon], 14, { duration: 1 }) }
  return null
}

export default function SpotFinder({ geo }) {
  const [selectedId, setSelectedId] = useState(null)
  const [locateNonce, setLocateNonce] = useState(0)
  const selected = spots.find((s) => s.id === selectedId)
  if (selected) return <SpotDetail spot={selected} onBack={() => setSelectedId(null)} />

  const season = riverSeason()
  // open venues first, then by difficulty
  const ordered = [...spots].sort((a, b) => (spotOpen(b.id, season) - spotOpen(a.id, season)) || (RANK[a.difficulty] - RANK[b.difficulty]))
  const here = geo?.lat != null ? [geo.lat, geo.lon] : null
  const nearest = here ? [...spots].sort((a, b) => miles(here, a.coords) - miles(here, b.coords))[0] : null

  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ WHERE TO GO</div>
      <h1 className="h1">SPOT FINDER</h1>
      <p className="lead">11 verified venues around Loughborough &amp; the River Soar. Tap <b>Near me</b> to jump the map to your GPS location — the dark map shows the rivers, canals and lakes around you wherever you are.</p>
      {season.closed && (
        <div className="notice amber"><b>{season.label} — until 16 June.</b> Natural river stretches are closed; canals and stillwaters (and the canalised Soar Navigation) stay open. Closed venues are marked below.</div>
      )}

      <div style={{ display: 'flex', gap: 9, marginBottom: 11, flexWrap: 'wrap', alignItems: 'center' }}>
        <button className="cta" onClick={() => setLocateNonce((n) => n + 1)}>📍 Near me</button>
        {here && nearest && <span className="pill cyan">You&rsquo;re ~{Math.round(miles(here, nearest.coords))} mi from {nearest.name}</span>}
        {geo?.error && geo.error !== 'unavailable' && <span className="pill amber">Location off — enable GPS &amp; allow access</span>}
      </div>

      <div className="mapwrap">
        <MapContainer center={here || [52.72, -1.19]} zoom={here ? 13 : 11} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <FlyToMe geo={geo} nonce={locateNonce} />
          {here && (
            <CircleMarker center={here} radius={8} pathOptions={{ color: '#38bdf8', fillColor: '#38bdf8', fillOpacity: 0.9, weight: 3 }}>
              <Popup><b>You are here</b><br />{geo.accuracy ? `±${Math.round(geo.accuracy)} m` : ''}</Popup>
            </CircleMarker>
          )}
          {spots.map((s) => (
            <CircleMarker
              key={s.id}
              center={s.coords}
              radius={9}
              pathOptions={{ color: DIFF_COLOUR[s.difficulty], fillColor: DIFF_COLOUR[s.difficulty], fillOpacity: 0.7, weight: 2 }}
              eventHandlers={{ click: () => setSelectedId(s.id) }}
            >
              <Popup>
                <b>{s.name}</b><br />{s.water}<br />
                <span style={{ color: DIFF_COLOUR[s.difficulty] }}>{s.difficulty}</span>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      {ordered.map((s) => {
        const open = spotOpen(s.id, season)
        return (
          <button key={s.id} className={`spot ${s.difficulty === 'Beginner' && open ? 'beginner' : ''}`} onClick={() => setSelectedId(s.id)} style={{ opacity: open ? 1 : 0.5 }}>
            <div className="spot-pin" style={{ borderColor: `${DIFF_COLOUR[s.difficulty]}66`, background: `${DIFF_COLOUR[s.difficulty]}1a` }}>{open ? '📍' : '🚫'}</div>
            <div className="spot-i">
              <div className="spot-n">{s.name}</div>
              <div className="spot-w">{SPOT_TYPE[s.id] === 'canal' ? 'Canal · open all year' : SPOT_TYPE[s.id] === 'stillwater' ? 'Stillwater · open all year' : s.water}</div>
            </div>
            {open ? <span className={`diff ${s.difficulty}`}>{s.difficulty}</span> : <span className="diff Advanced">CLOSED→16 JUN</span>}
            <span className="spot-arrow">›</span>
          </button>
        )
      })}
    </div>
  )
}
