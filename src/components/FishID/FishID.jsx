import { useState } from 'react'
import species from '../../data/species.json'

// Trait tags per species — used to rank likely matches from what you observed.
const TRAITS = {
  perch: ['deep', 'striped', 'spiny', 'redfins', 'nobarbels', 'olive'],
  roach: ['deep', 'silver', 'redeye', 'redfins', 'nobarbels'],
  'common-carp': ['deep', 'golden', 'barbels', 'big'],
  pike: ['long', 'teeth', 'mottled', 'olive', 'nobarbels'],
  tench: ['deep', 'olive', 'barbels', 'redeye', 'roundtail'],
  bream: ['deep', 'slab', 'silver', 'bronze', 'nobarbels', 'slimy'],
  chub: ['long', 'bigmouth', 'silver', 'nobarbels'],
  barbel: ['long', 'barbels', 'underslung', 'bronze'],
  gudgeon: ['long', 'barbels', 'small', 'spots'],
  rudd: ['deep', 'golden', 'upturned', 'redfins', 'nobarbels'],
}

const QUESTIONS = [
  { q: 'Body shape?', opts: [{ l: 'Long & slim', t: 'long' }, { l: 'Deep & round', t: 'deep' }] },
  { q: 'Whiskers (barbels) by the mouth?', opts: [{ l: 'Yes', t: 'barbels' }, { l: 'No', t: 'nobarbels' }] },
  { q: 'Main colour?', opts: [{ l: 'Silver', t: 'silver' }, { l: 'Golden / bronze', t: 'golden' }, { l: 'Olive / green', t: 'olive' }] },
  { q: 'Anything standout?', opts: [{ l: 'Dark stripes', t: 'striped' }, { l: 'Red eye', t: 'redeye' }, { l: 'Teeth & a beak', t: 'teeth' }, { l: 'Big wide mouth', t: 'bigmouth' }] },
  { q: 'Fins?', opts: [{ l: 'Red / orange fins', t: 'redfins' }, { l: 'Spiky front fin', t: 'spiny' }, { l: 'Plain fins', t: 'plain' }] },
]

export default function FishID({ onNavigate }) {
  const [picked, setPicked] = useState({}) // qIndex -> tag

  const tags = Object.values(picked)
  const ranked = species
    .map((s) => {
      const tt = TRAITS[s.id] || []
      const score = tags.filter((t) => tt.includes(t)).length
      return { s, score }
    })
    .sort((a, b) => b.score - a.score)

  const anySelected = tags.length > 0
  const top = ranked[0]
  const matches = anySelected ? ranked.filter((r) => r.score === top.score && r.score > 0) : []

  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ IDENTIFY</div>
      <h1 className="h1">WHAT DID I CATCH?</h1>
      <p className="lead">Landed something and not sure what it is? Tap what you can see — the most likely species rise to the top. Then open its dossier to confirm.</p>

      {QUESTIONS.map((qq, qi) => (
        <div className="panel" key={qi}>
          <div className="sec-label" style={{ margin: 0, marginBottom: 9 }}>{qq.q}</div>
          <div className="chiprow">
            {qq.opts.map((o) => (
              <button key={o.t} className={`pill ${picked[qi] === o.t ? 'cyan' : ''}`} style={{ fontSize: 11, padding: '7px 12px', textTransform: 'none', letterSpacing: 0 }}
                onClick={() => setPicked((p) => ({ ...p, [qi]: p[qi] === o.t ? undefined : o.t }))}>
                {picked[qi] === o.t ? '✓ ' : ''}{o.l}
              </button>
            ))}
          </div>
        </div>
      ))}

      {anySelected && (
        <div className="panel green">
          <div className="panel-h"><span className="ico">🔬</span><span className="ttl green">Most likely</span><span className="meta">{matches.length} MATCH{matches.length === 1 ? '' : 'ES'}</span></div>
          {matches.slice(0, 4).map(({ s, score }) => (
            <button key={s.id} className="spot" onClick={() => onNavigate('library', s.id)} style={{ marginBottom: 8 }}>
              <div className="spot-pin" style={{ borderColor: `${s.palette.fin}66`, background: `${s.palette.back}33` }}>🐟</div>
              <div className="spot-i"><div className="spot-n">{s.commonName}</div><div className="spot-w">{s.latinName} · {Math.round((score / Math.max(1, tags.length)) * 100)}% of your traits</div></div>
              <span className="spot-arrow">›</span>
            </button>
          ))}
          <button className="pill" style={{ marginTop: 4 }} onClick={() => setPicked({})}>↺ Reset</button>
        </div>
      )}

      <div className="notice">Tip: the quickest tells — <b>stripes + spiky fin = perch</b>, <b>red eye = roach</b>, <b>upturned gold = rudd</b>, <b>4 whiskers + underslung mouth = barbel</b>, <b>teeth &amp; beak = pike</b> (handle with care &amp; a wire trace).</div>
    </div>
  )
}
