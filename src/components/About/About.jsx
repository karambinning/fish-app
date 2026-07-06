import { useState } from 'react'

const readJSON = (k) => { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }

export default function About() {
  const [confirm, setConfirm] = useState(false)
  const catches = readJSON('fish.catches') || []
  const academy = readJSON('fish.academy') || {}
  const steps = readJSON('fish.today.steps') || {}
  const shop = readJSON('fish.shoppingList') || {}
  const KEYS = ['fish.catches', 'fish.academy', 'fish.today.steps', 'fish.session', 'fish.shoppingList', 'fish.scienceMode']
  const reset = () => { KEYS.forEach((k) => localStorage.removeItem(k)); window.location.reload() }
  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH</div>
      <h1 className="h1">ABOUT</h1>
      <p className="lead">FISH is the fishing module of <strong>KAMPING</strong> — KAM's camping, survival &amp; outdoors companion. Built to get a complete beginner catching today, then to grow with you.</p>

      <div className="panel">
        <div className="panel-h"><span className="ico">🎣</span><span className="ttl cyan">What it is</span></div>
        <p className="prose">A free, offline-friendly guide to UK freshwater fishing for three users: the absolute beginner, the developing angler, and the curious scientist. Everything runs in your browser — no account, no tracking, no backend.</p>
      </div>

      <div className="panel">
        <div className="panel-h"><span className="ico">🧩</span><span className="ttl cyan">Modules</span></div>
        <div className="rm"><span className="st live">LIVE</span> Today — your guided plan to catch a fish now</div>
        <div className="rm"><span className="st live">LIVE</span> Spot Finder — 11 Loughborough &amp; Soar venues on a map</div>
        <div className="rm"><span className="st live">LIVE</span> Fish Library — interactive 3D models + biology for 10 species</div>
        <div className="rm"><span className="st live">LIVE</span> Gear · Rules &amp; Licence · Conditions · Academy · Catch Log · History</div>
      </div>

      <div className="panel green">
        <div className="panel-h"><span className="ico">⛺</span><span className="ttl green">Part of KAMPING</span></div>
        <p className="prose">KAMPING is the wider outdoors app — trip planning, camping, survival and the outdoors, all in one. FISH plugs in as its angling module and, in turn, as a feature of the KAM platform. The 3D fish library and science layer are built to live on as a permanent reference.</p>
      </div>

      <div className="panel">
        <div className="panel-h"><span className="ico">📚</span><span className="ttl cyan">Data &amp; credits</span></div>
        <div className="bio"><div className="l">Records</div><div className="t">British rod-caught records via the Angling Trust / British Record Fish Committee.</div></div>
        <div className="bio"><div className="l">Venues</div><div className="t">Loughborough Soar Angling Society waters &amp; local knowledge. Always confirm permits, access and coordinates on the ground.</div></div>
        <div className="bio"><div className="l">Weather</div><div className="t">Live conditions from Open-Meteo (open data, no key).</div></div>
        <div className="bio"><div className="l">Maps</div><div className="t">OpenStreetMap data, CARTO dark tiles, rendered with Leaflet.</div></div>
        <div className="bio"><div className="l">Licence facts</div><div className="t">Environment Agency / gov.uk — verify current prices before you buy.</div></div>
      </div>

      <div className="panel red">
        <div className="panel-h"><span className="ico">⚙</span><span className="ttl red">Settings · on-device data</span></div>
        <p className="prose" style={{ marginBottom: 10 }}>Everything is stored only on this device — no account, no cloud, no tracking. Here&rsquo;s what&rsquo;s saved:</p>
        <div className="kv"><span className="k">Catches logged</span><span className="v">{catches.length}</span></div>
        <div className="kv"><span className="k">Academy lessons done</span><span className="v">{Object.keys(academy).length}</span></div>
        <div className="kv"><span className="k">Field-plan steps ticked</span><span className="v">{Object.values(steps).filter(Boolean).length}</span></div>
        <div className="kv"><span className="k">Shopping list ticks</span><span className="v">{Object.values(shop).filter(Boolean).length}</span></div>
        {!confirm ? (
          <button className="cta" style={{ marginTop: 12, background: 'transparent', color: 'var(--red)', border: '1px solid var(--red)' }} onClick={() => setConfirm(true)}>Reset all data…</button>
        ) : (
          <div style={{ marginTop: 12 }}>
            <p className="prose" style={{ color: 'var(--red)', marginBottom: 8 }}>This permanently clears your catches, progression, Academy progress and lists. It can&rsquo;t be undone.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="cta" style={{ background: 'var(--red)', borderColor: 'var(--red)', color: '#fff' }} onClick={reset}>Yes, erase everything</button>
              <button className="cta ghost" onClick={() => setConfirm(false)}>Cancel</button>
            </div>
          </div>
        )}
      </div>

      <div className="notice amber">
        Always fish legally and safely: get your rod licence, hold the right permit, observe close seasons, return coarse fish alive, and take all litter and line home.
      </div>
    </div>
  )
}
