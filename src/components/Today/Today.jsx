import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import { windDir, fmtTime } from '../../hooks/useWeather.js'
import { riverSeason } from '../../lib/season.js'
import RigDiagram from './RigDiagram.jsx'
import { HookMaggot, BiteSequence } from './Diagrams.jsx'

// ── Conditions readout (data comes from App so the sidebar shares it) ──
function ConditionsReadout({ weather, cond, river }) {
  if (weather?.loading) return <div className="panel"><div className="loader">READING LIVE CONDITIONS…</div></div>
  if (!cond || !weather?.current) {
    return <div className="panel amber"><div className="panel-h"><span className="ico">⚠</span><span className="ttl amber">Conditions feed offline</span></div><p className="prose">No live data — but for small fish on a float, any mild, settled day is worth a go. Avoid only gales and hard frost.</p></div>
  }
  const c = weather.current
  const col = cond.score >= 8 ? 'var(--green)' : cond.score >= 6 ? 'var(--cyan)' : cond.score >= 4 ? 'var(--amber)' : 'var(--red)'
  return (
    <div className="panel">
      <div className="panel-h"><span className="ico">📡</span><span className="ttl cyan">Live conditions · Loughborough</span><span className="meta">OPEN-METEO</span></div>
      <div className="verdict">
        <div className="score-ring" style={{ borderColor: col }}><span className="n" style={{ color: col }}>{cond.score}</span><span className="d">/ 10</span></div>
        <div>
          <div className="display" style={{ fontSize: 26, color: col, lineHeight: 1 }}>{cond.verdict}</div>
          <div className="chiprow" style={{ marginTop: 8 }}>
            <span className="pill">{Math.round(c.temperature_2m)}°C</span>
            <span className="pill">💨 {Math.round(c.wind_speed_10m)}MPH {windDir(c.wind_direction_10m)}</span>
            <span className="pill">{Math.round(c.surface_pressure)}HPA {weather.trend ? (weather.trend.dir === 'rising' ? '↑' : weather.trend.dir === 'falling' ? '↓' : '→') : ''}</span>
            {weather.sun && <span className="pill">☀ {fmtTime(weather.sun.sunrise)}–{fmtTime(weather.sun.sunset)}</span>}
            {river?.state && <span className="pill cyan">🌊 SOAR {river.state}</span>}
          </div>
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        {cond.notes.map((n, i) => <div key={i} className="prose" style={{ fontSize: 12, padding: '5px 0', borderBottom: '1px solid var(--line)' }}>› {n}</div>)}
        {river?.note && <div className="prose" style={{ fontSize: 12, padding: '5px 0' }}>› {river.note}</div>}
      </div>
    </div>
  )
}

// ── GO NOW — the single concrete plan you can execute in the next hour ──
function GoNow({ weather, river, onNavigate }) {
  const now = new Date()
  let daylight = null
  if (weather?.sun?.sunset) {
    // pin the sunset to today's date so the countdown is always "today"
    const ss = new Date(weather.sun.sunset)
    const sunsetToday = new Date(now)
    sunsetToday.setHours(ss.getHours(), ss.getMinutes(), 0, 0)
    const mins = Math.round((sunsetToday - now) / 60000)
    if (mins > 0) daylight = mins > 90 ? `${Math.floor(mins / 60)}h ${mins % 60}m light left` : `${mins} min light — go now`
    else daylight = 'after dark'
  }
  const season = riverSeason()
  return (
    <div className="panel green" style={{ borderTopWidth: 3 }}>
      <div className="panel-h"><span className="ico">🚀</span><span className="ttl green">Go now · today&rsquo;s plan</span>{daylight && <span className="meta">{daylight.toUpperCase()}</span>}</div>

      {season.closed && (
        <div className="notice amber" style={{ marginBottom: 12 }}><b>River close season (until 16 June).</b> The natural River Soar stretches (Barrow, Sileby, Pillings) are shut. But the <b>canalised Soar Navigation through Loughborough is open all year</b> — fish <b>Bishop&rsquo;s Meadow</b> or the <b>town-centre canal</b>, or a stillwater. Those are the easy spots anyway.</div>
      )}

      <div className="bio"><div className="l" style={{ color: 'var(--green)' }}>1 · License up (phone, 2 min)</div><div className="t">Buy a 1-day rod licence (£7.30) at gov.uk, then a £5 LSAS day ticket — or buy the LSAS <b>E-day ticket on your phone at the bank</b>.</div></div>

      <div className="bio"><div className="l" style={{ color: 'var(--green)' }}>2 · Supply run (Loughborough)</div><div className="t">
        <b>Netbuster&rsquo;s Carp &amp; Coarse</b> — 34 Lisle St, Loughborough · <a href="tel:01509260610">01509 260610</a> — day tickets + a pint of maggots.<br />
        <span style={{ color: 'var(--text-3)' }}>Also: Soar Tackle, Kegworth · 01509 670436.</span> <a href="https://www.google.com/maps/search/fishing+tackle+shop+Loughborough" target="_blank" rel="noreferrer">Map →</a>
      </div></div>

      <div className="bio"><div className="l" style={{ color: 'var(--green)' }}>3 · Go to the easiest water</div><div className="t"><b>Loughborough Canal</b> — park on <b>Swingbridge Road</b>; the towpath holds roach, perch &amp; gudgeon and is <b>open all year, dawn–dusk</b>. (Bishop&rsquo;s Meadow, same Navigation, also open.) At dawn fish tight to the <b>far bank, moored boats and reed margins</b>.{river?.state && ` Soar is ${river.level != null ? river.level.toFixed(2) + 'm — ' : ''}${river.state.toLowerCase()}.`}</div></div>

      <div className="bio"><div className="l" style={{ color: 'var(--green)' }}>LSAS rules (don&rsquo;t get pulled)</div><div className="t">Day ticket <b>dawn–dusk, bought before you go</b> (or E-day ticket on your phone). All fish returned alive · landing net · no night fishing · no fires/dogs · litter home.</div></div>

      <div className="bio"><div className="l" style={{ color: 'var(--green)' }}>4 · The 5-minute method (no casting)</div><div className="t">Set the float so the bait just touches bottom, hook 2 maggots, and <b>lower it straight down in the margin at your feet</b>. Feed a few maggots. Watch the float. That alone catches roach &amp; perch all day — no casting needed.</div></div>

      <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
        <a className="cta" href="https://www.gov.uk/fishing-licences/buy-a-fishing-licence" target="_blank" rel="noreferrer">Buy licence →</a>
        <a className="cta ghost" href="https://www.google.com/maps/dir/?api=1&destination=Swingbridge+Road,+Loughborough" target="_blank" rel="noreferrer">🧭 Directions</a>
        <button className="cta" style={{ background: 'transparent', color: 'var(--green)', border: '1px solid var(--green)' }} onClick={() => onNavigate('session')}>▶ Start a session</button>
        <button className="cta" style={{ background: 'transparent', color: 'var(--red)', border: '1px solid var(--red)' }} onClick={() => onNavigate('setup')}>🧰 Rod tangling? Reel clinic</button>
      </div>
    </div>
  )
}

// ── First 30 minutes on the bank (dawn) ──
const FIRST30 = [
  { t: '0–5 min', d: 'Set up: rod together, line on the roller, bail closed by hand. Clip a plummet on and find the depth in the near margin — set the float so only the tip shows with the bait just on the bottom.' },
  { t: '5–8 min', d: 'Pick ONE spot a rod-length out (tight to the far bank, reeds or a moored boat) and feed a small pinch — about 10 maggots — there. Always feed the same spot.' },
  { t: '8–10 min', d: 'Hook 2 maggots through the fat end. Lower the rig in right on your fed spot. Tighten so the line to the float is straight.' },
  { t: '10–25 min', d: 'Watch the float. Throw ~6 maggots in every 2–3 minutes. When the tip slides under, lift smoothly to set the hook. At first light fish feed hard — expect a roach or perch within 20 minutes.' },
  { t: '25–30 min', d: 'No bites? Shallow up by 30 cm (slide the float down), drop to a single maggot and a smaller hook, or move two pegs along. Keep feeding little and often.' },
]
function FirstLight() {
  return (
    <div className="panel blue">
      <div className="panel-h"><span className="ico">🌅</span><span className="ttl blue">First light · your first 30 minutes</span><span className="meta">DAWN IS PRIME</span></div>
      {FIRST30.map((s, i) => (
        <div className="trow" key={i}>
          <div className="tval" style={{ minWidth: 64, textAlign: 'left', color: 'var(--blue)' }}>{s.t}</div>
          <div className="tlead"><div className="tdesc" style={{ color: 'var(--text-2)', fontSize: 12 }}>{s.d}</div></div>
        </div>
      ))}
    </div>
  )
}

// ── Bait & feeding plan ──
function BaitPlan() {
  return (
    <div className="panel amber">
      <div className="panel-h"><span className="ico">🪱</span><span className="ttl amber">Bait &amp; feeding plan</span></div>
      <div className="kv"><span className="k">Buy</span><span className="v">1 pint of maggots (red + white)</span></div>
      <div className="kv"><span className="k">On the hook</span><span className="v">1–2 maggots, fat end</span></div>
      <div className="kv"><span className="k">Feed</span><span className="v">~6–10 maggots, every 2–3 min</span></div>
      <div className="kv"><span className="k">Golden rule</span><span className="v">Little &amp; often, all to ONE spot</span></div>
      <p className="prose" style={{ marginTop: 10 }}>Don&rsquo;t tip the whole lot in — a steady trickle keeps fish competing in your swim. Loads of bites but missing them? Go to a <b>single maggot</b> and a smaller hook. Bites stopped? Feed less and rest the spot a few minutes. Bread flake is a fine backup if the maggots run low.</p>
    </div>
  )
}

// ── Tackle manifest (zero-knowledge: what each item is + why) ──
const MANIFEST = [
  { item: 'Rod + reel', rate: 'hi', need: 'ESSENTIAL', price: 'have it / £20', what: 'Your new rod, with a small reel of 3–4 lb line. A 10–13 ft float rod is ideal; any rod will catch a fish today.' },
  { item: 'Hooks to nylon', rate: 'hi', need: 'ESSENTIAL', price: '£2', what: 'Ready-tied hooks (size 16–18) on a short length of line. No knot-tying needed — loop it straight on.' },
  { item: 'Float (waggler)', rate: 'hi', need: 'ESSENTIAL', price: '£3', what: 'A small buoyant marker that shows you when a fish bites. The coloured tip is your bite indicator.' },
  { item: 'Split shot', rate: 'hi', need: 'ESSENTIAL', price: '£2', what: 'Tiny soft weights you pinch on the line to sink the bait and make the float sit up correctly.' },
  { item: 'Maggots', rate: 'hi', need: 'ESSENTIAL', price: '£3 / pint', what: 'Live bait — the #1 beginner bait. A pint is plenty. (Or bread + a tin of sweetcorn from any shop.)' },
  { item: 'Disgorger', rate: 'hi', need: 'ESSENTIAL', price: '£1', what: 'A cheap plastic tool to slide down the line and pop the hook out of the fish quickly and safely.' },
  { item: 'Landing net', rate: 'med', need: 'STRONGLY ADVISED', price: '£8', what: 'A net on a handle to lift the fish from the water without it dropping off near the bank.' },
  { item: 'Plummet', rate: 'med', need: 'HANDY', price: '£1', what: 'A small weight that clips on the hook to measure how deep the water is, so you set the float right.' },
  { item: 'Bits', rate: 'lo', need: 'OPTIONAL', price: '£5', what: 'Scissors, a bait box, a towel for slimy hands, and a bag to take ALL line and litter home.' },
]

// ── Target intel — realistic first fish ──
const TARGETS = [
  { name: 'Roach', tag: 'EASIEST', where: 'Mid-water, near the bank', spot: 'Silver, red-tinged eyes, small reddish fins', bait: '1–2 maggots or a pinch of bread' },
  { name: 'Perch', tag: 'GREEDY', where: 'Near features — reeds, posts, boats', spot: 'Stripes + spiky front fin; bites boldly', bait: 'Worm or maggot; small lure' },
  { name: 'Gudgeon', tag: 'NON-STOP', where: 'On the bottom over gravel', spot: 'Small, bottom-hugging, one pair of barbels', bait: 'Single maggot on the bottom' },
]

// ── Troubleshooting intel ──
const TROUBLE = [
  { p: 'No bites after 15–20 min', f: 'Move the float so the bait is shallower or deeper. Try one rod-length further along. Feed a few maggots more often. Go a hook size smaller.' },
  { p: 'Float lies flat on its side', f: 'Your bait/shot is too shallow or sitting on the bottom — the float can\'t cock. Slide the float DOWN the line (less depth) until only the tip shows.' },
  { p: 'Float keeps dragging under instantly', f: 'You\'re set too deep and the shot is on the bottom, OR there\'s flow. Reduce the depth a little.' },
  { p: 'Fish keep coming off', f: 'Strike a touch sooner and more smoothly; keep the line tight as you draw it in; use a landing net for anything bigger than your hand.' },
  { p: 'Line keeps tangling', f: 'Cast gently underarm, not hard overhead. Make sure the float and shot are spaced out, not bunched. Don\'t overload with shot.' },
  { p: 'Windy and the float races off', f: 'Find a bank with the wind at your back or off your face. Sink the rod tip under the water after casting to pin the line down.' },
]

const GLOSSARY = [
  ['Swim', 'The patch of water in front of you that you\'re fishing.'],
  ['Shotting', 'Adding split shot so the float sits upright with only the tip showing.'],
  ['Plumbing the depth', 'Using a plummet to find how deep the water is before you fish.'],
  ['Bail arm', 'The wire arm on the reel you flip open to cast and closed to wind in.'],
  ['Hooklength', 'The short final piece of line the hook is tied to (the "hooks to nylon").'],
  ['Loose feed', 'Throwing a few free maggots in regularly to draw fish in — "little and often".'],
  ['On the drop', 'Fish taking the bait as it sinks, before it reaches the bottom.'],
  ['Strike', 'Lifting the rod to set the hook when the float goes under.'],
  ['Disgorger', 'The tool used to remove the hook from the fish.'],
]

const STEPS = [
  { id: 'licence', tag: 'LEGAL · FIRST', tagClass: 'red', title: 'Get your rod licence', body: (
    <>
      <p>By law, anyone <b>13 or over</b> must have an Environment Agency rod licence to fish in England. No licence = up to a <b>£2,500</b> fine. It takes <b>2 minutes</b> on your phone.</p>
      <ul>
        <li><b>1-day coarse licence: £7.30</b> (8-day £14.70 · annual £36.80)</li>
        <li>Under 13: free, none needed. 13–16: free, but you must still register one.</li>
        <li><a href="https://www.gov.uk/fishing-licences/buy-a-fishing-licence" target="_blank" rel="noreferrer">gov.uk/fishing-licences →</a></li>
      </ul>
      <span className="def"><b>Also:</b> most local waters need a <b>club permit</b> (Loughborough Soar Angling Society) on top of the licence — a day ticket from Soar Tackle covers you.</span>
    </>
  ) },
  { id: 'spot', tag: 'WHERE', tagClass: 'green', title: 'Choose your swim', nav: 'spots', navLabel: 'Open Venue Recon', body: (
    <>
      <p>Go where small fish are abundant and the bank is flat and safe. Best starts near Loughborough: <b>Loughborough Canal (town centre)</b> or <b>Bishop&rsquo;s Meadow</b>.</p>
      <span className="def"><b>"Swim"</b> = the bit of water right in front of you. Pick one next to a <b>feature</b> — reeds, a moored boat, an overhanging tree, a bridge — fish gather near cover. You only need to fish <b>1–2 rod-lengths out</b>, often right under your feet.</span>
    </>
  ) },
  { id: 'kit', tag: 'ACQUIRE', tagClass: 'amber', title: 'Get your kit & bait', nav: 'gear', navLabel: 'Full tackle intel', body: (
    <p>See the <b>Tackle Manifest</b> above — a local shop (Soar Tackle) will hand you everything for about £20. Maggots are your bait. Grab a towel and a bag for your litter.</p>
  ) },
  { id: 'assemble', tag: 'SET UP', tagClass: 'cyan', title: 'Assemble the rod', body: (
    <ol>
      <li>Slot the rod sections together, twisting gently so all the <b>line guides (the little rings)</b> line up in one straight row.</li>
      <li>Push the <b>reel</b> foot into the reel seat near the handle and tighten the locking collar so it can&rsquo;t wobble.</li>
    </ol>
  ) },
  { id: 'line', tag: 'SET UP', tagClass: 'cyan', title: 'Thread the line', body: (
    <>
      <ol>
        <li>Flip open the <b>bail arm</b> (the wire arm on the reel).</li>
        <li>Pull off a couple of metres of line and thread it through <b>every ring</b> from the reel to the rod tip — miss none (easy mistake).</li>
        <li>Close the bail arm by winding the handle once.</li>
      </ol>
      <span className="def"><b>Bail arm</b> = open it to let line out (casting), closed to wind line in.</span>
    </>
  ) },
  { id: 'rig', tag: 'RIG', tagClass: 'cyan', title: 'Build the float rig', diagram: 'rig', body: (
    <ol>
      <li>Thread the <b>waggler float</b> onto the line (or clip it on by its bottom ring).</li>
      <li>Pinch <b>3–4 split shot</b> onto the line under the float so only the coloured <b>tip</b> shows above water. This is <b>"shotting"</b>.</li>
      <li>Attach the <b>hooklength</b> (your hooks-to-nylon) to the main line with a simple loop-to-loop.</li>
    </ol>
  ) },
  { id: 'depth', tag: 'RIG', tagClass: 'cyan', title: 'Find the depth (plumb up)', body: (
    <>
      <p>Clip a <b>plummet</b> (small weight) on the hook and lower it in. Adjust the float up or down until the <b>tip just shows</b> at the surface — now your bait will sit just on/above the bottom, where the fish feed. Remove the plummet.</p>
      <span className="def">No plummet? Set the depth to roughly the length of the rod handle to start, then adjust: float lies flat = too deep; float pulls under = too shallow.</span>
    </>
  ) },
  { id: 'bait', tag: 'BAIT', tagClass: 'green', title: 'Bait the hook', diagram: 'hook', body: (
    <p>Nick <b>1–2 maggots</b> through the fat (blunt) end so they stay wriggling — don&rsquo;t bury the hook point. Bread: pinch a pea-sized piece on. Sweetcorn: thread one grain, leave the point showing. See the diagram.</p>
  ) },
  { id: 'cast', tag: 'FISH IT', tagClass: 'green', title: 'Feed & cast', body: (
    <>
      <ol>
        <li>Open the bail arm, hold the line against the rod with your finger, swing the rig out <b>gently underarm</b> a rod-length or two, and let go. Close the bail arm.</li>
        <li>Throw a small pinch of maggots around your float. Repeat every few minutes — <b>"little and often"</b> keeps fish feeding in your swim.</li>
        <li>Wind in any slack so the line from rod tip to float is straight.</li>
      </ol>
    </>
  ) },
  { id: 'strike', tag: 'THE BITE', tagClass: 'amber', title: 'Read the float & strike', diagram: 'bite', body: (
    <>
      <p>The float is your alarm. When a fish takes the bait the tip will <b>dip, slide sideways, or shoot under</b>. The moment it goes <b>under</b>, <b>lift the rod firmly and smoothly</b> upward — don&rsquo;t yank. That sets the hook. See the sequence.</p>
      <span className="def">Missed it? Totally normal — everyone misses bites. Re-bait, cast back to the same spot, and keep feeding. Persistence catches fish.</span>
    </>
  ) },
  { id: 'land', tag: 'LAND', tagClass: 'green', title: 'Play & land it', body: (
    <p>Keep the <b>rod tip up</b> and the line tight — let the rod&rsquo;s bend tire the fish. Don&rsquo;t wind against a fish that&rsquo;s pulling hard; let it tire, then draw it gently over a <b>wetted landing net</b> and lift.</p>
  ) },
  { id: 'return', tag: 'RELEASE', tagClass: 'green', title: 'Unhook & return', nav: 'catch', navLabel: 'Log your catch', body: (
    <ol>
      <li><b>Wet your hands</b> first (dry hands damage the fish&rsquo;s protective slime).</li>
      <li>Hold the fish gently; slide the <b>disgorger</b> down the line to free the hook.</li>
      <li>Lower it back and let it <b>swim off on its own</b>. Coarse fish are always returned alive.</li>
      <li>That&rsquo;s your first fish. 🎣 Log it in the Field Journal.</li>
    </ol>
  ) },
]

export default function Today({ onNavigate, weather, cond, river }) {
  const [done, setDone] = useLocalStorage('fish.today.steps', {})
  const toggle = (id) => setDone((d) => ({ ...d, [id]: !d[id] }))
  const completed = STEPS.filter((s) => done[s.id]).length

  return (
    <div className="fade">
      <div className="kicker">KAMPING ▸ FISH ▸ FIELD ORDERS</div>
      <h1 className="h1">OPERATION:<br />FIRST FISH</h1>
      <p className="lead">Never fished? New rod? This is the complete field manual to land a fish on the River Soar today — assuming you know nothing. Start with <b style={{ color: 'var(--green)' }}>Go now</b>, then work the full operation below. <b style={{ color: 'var(--cyan)' }}>{completed}/{STEPS.length} steps complete.</b></p>

      <GoNow weather={weather} river={river} onNavigate={onNavigate} />

      <ConditionsReadout weather={weather} cond={cond} river={river} />

      <div className="notice green"><b>Mission target:</b> a <b>roach</b>, <b>perch</b> or <b>gudgeon</b> — small, everywhere, and they bite all day on maggots right by the bank. Carp and pike come later; small fish build the skills and the confidence first.</div>

      <FirstLight />
      <BaitPlan />

      {/* TARGET INTEL */}
      <div className="panel green">
        <div className="panel-h"><span className="ico">🎯</span><span className="ttl green">Target intel</span><span className="meta">3 SPECIES</span></div>
        <div className="intel">
          {TARGETS.map((t) => (
            <div className="trow" key={t.name}>
              <div className="tlead">
                <div className="tname">{t.name} <span className="pill green" style={{ marginLeft: 4 }}>{t.tag}</span></div>
                <div className="tdesc"><b style={{ color: 'var(--text-2)' }}>Spot it:</b> {t.spot}<br /><b style={{ color: 'var(--text-2)' }}>Where:</b> {t.where} · <b style={{ color: 'var(--text-2)' }}>Bait:</b> {t.bait}</div>
              </div>
            </div>
          ))}
        </div>
        <button className="cta ghost" style={{ marginTop: 10 }} onClick={() => onNavigate('library')}>Open target dossiers (3D) →</button>
      </div>

      {/* TACKLE MANIFEST */}
      <div className="panel amber">
        <div className="panel-h"><span className="ico">🎣</span><span className="ttl amber">Tackle manifest</span><span className="meta">~£20 STARTER</span></div>
        <div className="intel">
          {MANIFEST.map((m) => (
            <div className="trow" key={m.item}>
              <div className="tlead"><div className="tname">{m.item}</div><div className="tdesc">{m.what}</div></div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5, flexShrink: 0 }}>
                <span className={`rate ${m.rate}`}>{m.need}</span>
                <span className="tval">{m.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* THE OPERATION */}
      <div className="sec-label">▸ The operation — {STEPS.length} steps</div>
      {STEPS.map((s, i) => {
        const isDone = !!done[s.id]
        return (
          <div key={s.id} className={`step ${isDone ? 'done' : ''}`}>
            <div className="step-num">{i === 0 ? '!' : i}</div>
            <div className="step-body">
              <div className="step-title">{s.title}<span className={`pill ${s.tagClass}`}>{s.tag}</span></div>
              <div className="step-text">{s.body}</div>
              {s.diagram === 'rig' && <div style={{ marginTop: 10, maxWidth: 340 }}><RigDiagram /></div>}
              {s.diagram === 'hook' && <div style={{ marginTop: 10, maxWidth: 340 }}><HookMaggot /></div>}
              {s.diagram === 'bite' && <div style={{ marginTop: 10, maxWidth: 360 }}><BiteSequence /></div>}
              {s.nav && <button className="cta ghost" style={{ marginTop: 10 }} onClick={() => onNavigate(s.nav)}>{s.navLabel} →</button>}
            </div>
            <button className="step-check" onClick={() => toggle(s.id)} aria-label="Mark done">{isDone ? '✓' : ''}</button>
          </div>
        )
      })}

      {/* TROUBLESHOOTING */}
      <div className="panel red">
        <div className="panel-h"><span className="ico">🛠</span><span className="ttl red">Troubleshooting · if it&rsquo;s not working</span></div>
        {TROUBLE.map((t) => (
          <div className="bio" key={t.p}><div className="l" style={{ color: 'var(--amber)' }}>{t.p}</div><div className="t">{t.f}</div></div>
        ))}
      </div>

      {/* GLOSSARY */}
      <div className="panel">
        <div className="panel-h"><span className="ico">📖</span><span className="ttl cyan">Glossary · plain English</span></div>
        {GLOSSARY.map(([term, def]) => (
          <div className="kv" key={term}><span className="k" style={{ color: 'var(--cyan)' }}>{term}</span><span className="v" style={{ fontWeight: 400, color: 'var(--text-2)', textAlign: 'right', maxWidth: '70%' }}>{def}</span></div>
        ))}
      </div>

      <div className="notice"><b>Safety:</b> tell someone where you are; watch slippery/steep banks; never cast near overhead power lines; carry a phone. Take <b>all</b> line and litter home — discarded line kills wildlife.</div>
    </div>
  )
}
