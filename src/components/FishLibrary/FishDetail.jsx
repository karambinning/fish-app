import { Suspense, lazy, useState } from 'react'
import extra from '../../data/species-extra.json'
import { useSpeciesIntel, fmtNum } from '../../hooks/useSpeciesIntel.js'

const Fish3DViewer = lazy(() => import('./Fish3DViewer.jsx'))

const MODES = [
  { id: 'external', label: 'EXTERNAL' },
  { id: 'skeleton', label: 'SKELETON' },
  { id: 'organs', label: 'ORGANS' },
  { id: 'sensory', label: 'SENSORY' },
]
const BIO_FIELDS = [
  { key: 'cardiovascular', label: 'Cardiovascular' },
  { key: 'respiratory', label: 'Respiratory' },
  { key: 'swimBladder', label: 'Swim bladder' },
  { key: 'sensory', label: 'Sensory' },
  { key: 'reproductive', label: 'Reproductive' },
  { key: 'feeding', label: 'Feeding' },
]

export default function FishDetail({ species, scienceMode, onBack }) {
  const [mode, setMode] = useState('external')
  const [hotspot, setHotspot] = useState(null)
  const a = species.angling
  const x = extra[species.id] || {}
  const intel = useSpeciesIntel(species.latinName)

  return (
    <div className="page fade">
      <button className="back" onClick={onBack}>← TARGET DOSSIERS</button>

      <div className="dh">
        <div className="kicker">DOSSIER · {species.family.toUpperCase()}</div>
        <h1 className="h1">{species.commonName}</h1>
        <span className="latin">{species.latinName}</span>
      </div>

      {/* LIVE PHOTO */}
      {intel.photo && (
        <div style={{ border: '1px solid var(--border)', marginBottom: 12, position: 'relative' }}>
          <img src={intel.photo.url} alt={species.commonName} style={{ width: '100%', display: 'block', maxHeight: 240, objectFit: 'cover' }} loading="lazy" />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(4,8,15,0.78)', padding: '4px 9px', fontSize: 8, letterSpacing: 1, color: 'var(--text-3)' }}>
            📷 {intel.photo.source} · {intel.photo.attribution || 'CC'}
          </div>
        </div>
      )}

      {/* 3D MODEL */}
      <div className="sec-label">▸ Anatomical model</div>
      <div className="viewer">
        <Suspense fallback={<div className="loader">LOADING 3D MODEL…</div>}>
          <Fish3DViewer species={species} mode={mode} onHotspot={setHotspot} />
        </Suspense>
        {hotspot && (
          <div className="anatomy-pop">
            <button className="x" onClick={() => setHotspot(null)}>×</button>
            <h4>{hotspot.label}</h4><p>{hotspot.text}</p>
          </div>
        )}
        <div className="viewer-hint">Drag to rotate · scroll to zoom · tap a glowing node</div>
      </div>
      <div className="toggles">
        {MODES.map((m) => <button key={m.id} className={`tg ${mode === m.id ? 'active' : ''}`} onClick={() => { setMode(m.id); setHotspot(null) }}>{m.label}</button>)}
      </div>

      {/* OVERVIEW (live from Wikipedia) */}
      {(intel.wiki || intel.loading) && (
        <div className="panel">
          <div className="panel-h"><span className="ico">📖</span><span className="ttl cyan">Overview</span><span className="meta">{intel.loading ? 'FETCHING…' : 'WIKIPEDIA'}</span></div>
          <p className="prose">{intel.wiki || 'Loading live data…'}</p>
          {intel.wikiUrl && <a className="pill cyan" style={{ marginTop: 8 }} href={intel.wikiUrl} target="_blank" rel="noreferrer">Full article →</a>}
        </div>
      )}

      {/* IDENTIFY */}
      <div className="panel blue">
        <div className="panel-h"><span className="ico">🔍</span><span className="ttl blue">Identify it</span></div>
        <p className="prose">{x.identify || species.biology.externalFeatures}</p>
        {x.similar && <div className="bio"><div className="l">Tell it apart</div><div className="t">{x.similar}</div></div>}
      </div>

      {/* HOW TO CATCH */}
      <div className="panel green">
        <div className="panel-h"><span className="ico">🎣</span><span className="ttl green">How to catch it</span></div>
        <div className="kv"><span className="k">Best bait</span><span className="v">{a.bestBait}</span></div>
        <div className="kv"><span className="k">Technique</span><span className="v">{a.bestTechnique}</span></div>
        <div className="kv"><span className="k">Best season</span><span className="v">{a.bestSeason}</span></div>
        <div className="kv"><span className="k">Time of day</span><span className="v">{a.bestTime}</span></div>
        <div className="kv"><span className="k">Where</span><span className="v">{a.bestWater}</span></div>
      </div>

      {(a.tips?.length || a.fieldNotes?.length) && (
        <div className="panel green">
          <div className="panel-h"><span className="ico">📍</span><span className="ttl green">Field notes &amp; tips</span><span className="meta">VERIFIED · SOAR</span></div>
          {a.tips?.map((t, i) => <div className="bio" key={'tip' + i}><div className="t">› {t}</div></div>)}
          {a.fieldNotes?.map((f, i) => <div className="bio" key={'fn' + i}><div className="l">{f.location} · {f.date}</div><div className="t">{f.observation}</div></div>)}
        </div>
      )}

      {/* FIELD DATA + LIVE INTEL */}
      <div className="panel">
        <div className="panel-h"><span className="ico">📊</span><span className="ttl cyan">Field data</span></div>
        <div className="kv"><span className="k">Family</span><span className="v">{species.family}</span></div>
        {scienceMode && <div className="kv"><span className="k">Order</span><span className="v">{species.order}</span></div>}
        {scienceMode && <div className="kv"><span className="k">Class</span><span className="v">{species.class}</span></div>}
        <div className="kv"><span className="k">UK record</span><span className="v">{species.ukRecord}</span></div>
        <div className="kv"><span className="k">Average</span><span className="v">{species.averageWeight}</span></div>
        <div className="kv"><span className="k">Max length</span><span className="v">{species.maxLength}</span></div>
        <div className="kv"><span className="k">Lifespan</span><span className="v">{species.lifespan}</span></div>
        <div className="kv"><span className="k">Conservation</span><span className="v">{species.conservationStatus}</span></div>
        <div className="kv"><span className="k">GB records (GBIF)</span><span className="v cyan">{intel.loading ? '…' : fmtNum(intel.gbifGB)}</span></div>
        <div className="kv"><span className="k">iNaturalist sightings</span><span className="v cyan">{intel.loading ? '…' : fmtNum(intel.inatObs)}</span></div>
      </div>

      {/* HABITAT & RANGE */}
      {(x.habitat || x.distribution || x.behaviour) && (
        <div className="panel amber">
          <div className="panel-h"><span className="ico">🗺</span><span className="ttl amber">Habitat &amp; behaviour</span></div>
          {x.habitat && <div className="bio"><div className="l">Habitat</div><div className="t">{x.habitat}</div></div>}
          {x.distribution && <div className="bio"><div className="l">Distribution</div><div className="t">{x.distribution}</div></div>}
          {x.behaviour && <div className="bio"><div className="l">Behaviour</div><div className="t">{x.behaviour}</div></div>}
          {x.season && <div className="bio"><div className="l">When to target</div><div className="t">{x.season}</div></div>}
        </div>
      )}

      {/* BIOLOGY */}
      <div className="panel">
        <div className="panel-h"><span className="ico">🧬</span><span className="ttl cyan">Biology &amp; anatomy</span>{!scienceMode && <span className="meta">SCI LAYER FOR MORE</span>}</div>
        {BIO_FIELDS.map((f) => {
          const technical = ['cardiovascular', 'respiratory', 'reproductive'].includes(f.key)
          if (technical && !scienceMode) return null
          return <div className="bio" key={f.key}><div className="l">{f.label}</div><div className="t">{species.biology[f.key]}</div></div>
        })}
      </div>

      {/* HISTORY & ECOLOGY */}
      <div className="panel orange">
        <div className="panel-h"><span className="ico">📜</span><span className="ttl orange">History &amp; ecology</span></div>
        <div className="bio"><div className="l">Heritage</div><div className="t">{species.history}</div></div>
        <div className="bio"><div className="l">Ecological role</div><div className="t">{species.ecology}</div></div>
      </div>

      <div className="notice"><b>Live intel</b> (photo, overview, occurrence counts) is pulled on demand from Wikipedia, iNaturalist &amp; GBIF — open data, no tracking. Cached by your browser; works from memory when offline.</div>
    </div>
  )
}
