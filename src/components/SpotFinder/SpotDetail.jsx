import { MapContainer, TileLayer, CircleMarker } from 'react-leaflet'
import speciesData from '../../data/species.json'
import { SPOT_TYPE } from '../../lib/season.js'

const DIFF_COLOUR = { Beginner: '#4ade80', Intermediate: '#fbbf24', Advanced: '#fb7185' }
const nameOf = (id) => speciesData.find((s) => s.id === id)?.commonName || id

// A concrete game plan derived from the venue's water type & species.
function gamePlan(spot) {
  const type = SPOT_TYPE[spot.id] || 'river'
  const easy = ['roach', 'perch', 'gudgeon', 'rudd'].filter((id) => spot.species.includes(id))
  const target = (easy[0] && nameOf(easy[0])) || nameOf(spot.species[0])
  const byType = {
    canal: { method: 'Light float (waggler or whip) fished on the near or far shelf', where: 'The far-bank shelf, tight to reeds, moored boats and bridges', bait: 'Maggots, fed little & often' },
    stillwater: { method: 'Waggler on the drop, or a light feeder', where: 'Margins, weed-bed edges and any features', bait: 'Maggots, caster, sweetcorn over a little groundbait' },
    river: { method: 'Trotting a float through the glide, or a light feeder', where: 'Steady glides, creases and the crease beside the main flow', bait: 'Maggots and caster; meat/pellet for the bigger fish' },
  }[type]
  return { target, ...byType }
}

export default function SpotDetail({ spot, onBack }) {
  const colour = DIFF_COLOUR[spot.difficulty]
  const [lat, lng] = spot.coords
  const plan = gamePlan(spot)
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`

  return (
    <div className="page fade">
      <button className="back" onClick={onBack}>← All spots</button>

      <div className="dh">
        <h1 className="h1">{spot.name}</h1>
        <span className="latin">{spot.water}</span>
      </div>

      <div className="chiprow" style={{ marginBottom: 14 }}>
        <span className={`diff ${spot.difficulty}`}>{spot.difficulty}</span>
        {spot.verified && <span className="pill green">✓ VERIFIED · {spot.verifiedDate}</span>}
        <a className="pill cyan" href={directions} target="_blank" rel="noreferrer">🧭 Directions</a>
      </div>

      <div className="mapwrap" style={{ height: 220 }}>
        <MapContainer center={spot.coords} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer attribution='&copy; OpenStreetMap &copy; CARTO' url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
          <CircleMarker center={spot.coords} radius={11} pathOptions={{ color: colour, fillColor: colour, fillOpacity: 0.7, weight: 2 }} />
        </MapContainer>
      </div>

      <div className="panel green">
        <div className="panel-h"><span className="ico">🐟</span><span className="ttl green">Species present</span></div>
        <div className="chiprow">{spot.species.map((id) => <span key={id} className="pill green">{nameOf(id)}</span>)}</div>
      </div>

      <div className="panel blue">
        <div className="panel-h"><span className="ico">🎯</span><span className="ttl blue">Game plan</span></div>
        <div className="kv"><span className="k">Target first</span><span className="v">{plan.target}</span></div>
        <div className="kv"><span className="k">Method</span><span className="v" style={{ maxWidth: '64%' }}>{plan.method}</span></div>
        <div className="kv"><span className="k">Where to fish</span><span className="v" style={{ maxWidth: '64%' }}>{plan.where}</span></div>
        <div className="kv"><span className="k">Bait</span><span className="v">{plan.bait}</span></div>
      </div>

      <div className="panel">
        <div className="panel-h"><span className="ico">📋</span><span className="ttl cyan">Plan your session</span></div>
        <div className="bio"><div className="l">Access</div><div className="t">{spot.access}</div></div>
        <div className="bio"><div className="l">Parking</div><div className="t">{spot.parking}</div></div>
        <div className="bio"><div className="l">Permit</div><div className="t">{spot.permit}</div></div>
      </div>

      <div className="panel amber">
        <div className="panel-h"><span className="ico">💡</span><span className="ttl amber">Local tips</span></div>
        <p className="prose">{spot.notes}</p>
      </div>

      {spot.catchHistory?.length > 0 && (
        <div className="panel green">
          <div className="panel-h"><span className="ico">🪝</span><span className="ttl green">Catch history</span></div>
          {spot.catchHistory.map((c, i) => (
            <div className="bio" key={i}><div className="l">{c.date}</div><div className="t"><b style={{ color: 'var(--text)' }}>{c.catch}</b> · {c.bait} · {c.method}</div></div>
          ))}
        </div>
      )}

      <div className="notice">Need an EA rod licence (13+) to fish in England — <a href="https://www.gov.uk/fishing-licences/buy-a-fishing-licence" target="_blank" rel="noreferrer">buy at gov.uk</a>. Check the venue permit and river close season (15 Mar–15 Jun) before casting.</div>
    </div>
  )
}
