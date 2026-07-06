import { useState } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'

const LEVELS = [
  {
    id: 'l1', title: 'First Cast', level: 'LEVEL 1 · BEGINNER', cls: 'green',
    chapters: [
      { t: 'Tackling up', text: 'Thread line through every rod ring, attach a float, pinch on shot so only the float tip shows, and tie on a hook. Set the depth so your bait just touches bottom.', q: 'On a float, how much should show above the water?', opts: ['The whole float', 'Just the coloured tip', 'Nothing'], a: 1 },
      { t: 'The underarm cast', text: 'Swing the rig out gently underarm a rod-length or two. Close in along the near shelf catches more fish than long casts — and tangles less.', q: 'Where do most canal fish feed?', opts: ['As far out as possible', 'Close in along the near shelf', 'Only in the middle'], a: 1 },
      { t: 'Striking & landing', text: 'When the float dips under, lift the rod smoothly to set the hook. Keep the line tight, draw the fish over a wet net, then unhook with wet hands.', q: 'What do you do when the float disappears?', opts: ['Wait 10 seconds', 'Lift the rod smoothly to set the hook', 'Reel as fast as possible'], a: 1 },
      { t: 'Shotting the float', text: 'Pinch small split shot onto the line below the float until only the coloured tip shows. Too little and the float lies flat; too much and it sinks. Bulk the shot near the hook for a quick fall, or spread it for a slow, natural drop.', q: 'Your float is lying flat on its side — what\'s wrong?', opts: ['Too much shot', 'Too little shot / set too shallow', 'The float is broken'], a: 1 },
      { t: 'Plumbing the depth', text: 'Clip a plummet onto the hook and lower it in. Slide the float up or down until the tip just shows — now the bait sits right on the bottom where fish feed. Re-check whenever you move swim.', q: 'A plummet is used to…', opts: ['Catch fish', 'Find the exact depth', 'Weigh the fish'], a: 1 },
      { t: 'Unhooking & fish care', text: 'Wet your hands, support the fish over a mat or wet grass, and ease the hook out with a disgorger or forceps. Barbless hooks make it easy. Return every coarse fish alive and let it swim off on its own.', q: 'Before handling a fish you should…', opts: ['Wet your hands', 'Dry your hands', 'Squeeze it tight'], a: 0 },
    ],
  },
  {
    id: 'l2', title: 'Reading Water', level: 'LEVEL 2', cls: 'cyan',
    chapters: [
      { t: 'Finding features', text: 'Fish hold near cover and food: overhanging trees, reed margins, moored boats, bridges, creases where fast and slow water meet, and depth changes.', q: 'Which is a good fish-holding feature?', opts: ['Open, featureless water', 'An overhanging tree or reed margin', 'The shallowest point'], a: 1 },
      { t: 'Depth & the bottom', text: 'Use a plummet to find the depth and feel whether the bottom is silt, gravel or weed. Different fish prefer different bottoms.', q: 'What tool finds the depth?', opts: ['A plummet', 'A landing net', 'A disgorger'], a: 0 },
      { t: 'Feeding little and often', text: 'Loose-feed a small pinch of bait regularly to draw fish in and keep them competing — better than one big pile.', q: 'Best feeding approach for confidence?', opts: ['One huge pile at the start', 'Little and often', 'Never feed'], a: 1 },
      { t: 'Watercraft — when fish feed', text: 'Low light is prime: the first and last two hours of daylight, and overcast days, give fish the confidence to feed in the margins and shallows. Bright, flat-calm days push them deep and spooky.', q: 'When are fish usually most confident?', opts: ['Bright midday sun', 'Dawn, dusk and overcast', 'Never'], a: 1 },
      { t: 'Canal vs river', text: 'Canals are steady and shallow — fish the near shelf, far shelf and the central track. Rivers have flow — fish the crease where fast meets slow, the slacks behind features, and trot a float through the glides.', q: 'On a river, a "crease" is…', opts: ['A type of hook', 'Where fast and slow water meet', 'The deepest point'], a: 1 },
      { t: 'Float depth adjustment', text: 'Fish are almost always deeper than you expect. If a float rig produces nothing after ~10 minutes, slide the float to fish 6 inches (15 cm) deeper, and keep going until you find them. Real proof: at Loughborough Canal Basin a shallow float caught nothing — going deeper produced 3 perch and a roach. Rule: shallow = nothing, deeper = fish.', q: 'Float fishing, no bites after 10 minutes — first thing to try?', opts: ['Move to a new lake', 'Set the float deeper', 'Pack up'], a: 1 },
      { t: 'Which side of a canal?', text: 'Beginners assume fish follow shade or the current. In reality perch and roach often sit in the SLACK water — the calm side away from the main flow. Test both banks. Real proof: every fish came from the calm LEFT bank, not the shaded, flowing right side.', q: 'Where do perch often sit on a canal?', opts: ['In the fastest flow', 'In the slack / calm water', 'Only in the deep middle'], a: 1 },
    ],
  },
  {
    id: 'l3', title: 'Species Mastery', level: 'LEVEL 3', cls: 'cyan',
    chapters: [
      { t: 'Match the bait to the fish', text: 'Maggots and bread for silverfish; sweetcorn, pellet and boilie for tench, bream and carp; deadbaits and lures for pike and perch.', q: 'Best all-round beginner bait?', opts: ['Boilies', 'Maggots', 'Deadbait'], a: 1 },
      { t: 'Identify your catch', text: 'Learn the key features: perch have spiny dorsals and stripes; roach have red-tinged eyes; rudd have an upturned mouth and dorsal set back; chub have a big rubbery mouth.', q: 'A fish with two dorsal fins and dark stripes is a…', opts: ['Roach', 'Perch', 'Bream'], a: 1 },
      { t: 'Seasons — what feeds when', text: 'Cold winter water slows coarse fish right down — fish small baits, slowly. 12–20°C is prime for roach, perch and tench. In high summer try dawn, dusk and shaded margins. Remember: rivers shut for coarse fish 15 March–15 June.', q: 'In cold water you should…', opts: ['Fish big baits fast', 'Fish small baits, slowly', 'Not bother feeding'], a: 1 },
      { t: 'Ambush predators vs flow feeders', text: 'Perch are ambush predators — they hold in slack water and wait for prey to drift TO them. Roach and chub are more likely to feed in or near the flow. Know which species you are targeting before you pick your spot: for perch, fish the calm side first.', q: 'Perch position themselves to…', opts: ['Chase prey in fast water', 'Ambush from slack water', 'Feed only at the surface'], a: 1 },
    ],
  },
  {
    id: 'l4', title: 'Advanced Tactics', level: 'LEVEL 4', cls: 'amber',
    chapters: [
      { t: 'Feeder & ledger', text: 'For bream, tench and carp at range, swap the float for a feeder packed with groundbait and watch a quivertip for bites.', q: 'What signals a bite when ledgering?', opts: ['The float', 'A pull on the quivertip', 'The reel'], a: 1 },
      { t: 'Lure fishing for predators', text: 'Cast and retrieve soft plastics or spinners for perch and pike. Always use a wire trace for pike — their teeth slice nylon.', q: 'Why use a wire trace for pike?', opts: ['Looks better', 'Their teeth cut normal line', 'It casts further'], a: 1 },
      { t: 'Pole & whip basics', text: 'A whip or pole presents the bait with no reel — perfect for accurate, close-in canal fishing. Ship the rig out, lower it onto your fed spot, and ship back to bring a fish to hand. Light, precise and deadly for silverfish.', q: 'A whip/pole is best for…', opts: ['Long-range carp', 'Accurate close-in silverfish', 'Sea fishing'], a: 1 },
    ],
  },
  {
    id: 'l5', title: 'Scientific Angler', level: 'LEVEL 5 · EXPERT', cls: 'red',
    chapters: [
      { t: 'Fish senses', text: 'Fish use a lateral line to sense vibration, a keen sense of smell, and (in cyprinids) pharyngeal teeth to grind food. Understanding senses sharpens your approach — stealth and scent both matter.', q: 'The lateral line detects…', opts: ['Colour', 'Vibration & water movement', 'Temperature only'], a: 1 },
      { t: 'Citizen science', text: 'Logging your catches — species, size, location, conditions — builds data that helps track fishery health over time. Your catch log is real ecological data.', q: 'Why log catches over time?', opts: ['Bragging only', 'It tracks fishery health (citizen science)', 'No reason'], a: 1 },
      { t: 'Pressure & weather', text: 'Barometric pressure is the angler\'s biggest weather factor. Falling pressure ahead of a front often triggers a feeding spell; a steady, settled glass is reliable; a sharp rise after high pressure is usually the toughest.', q: 'Which often triggers feeding?', opts: ['Sharp rising pressure', 'Falling pressure ahead of a front', 'No effect'], a: 1 },
    ],
  },
]

function Chapter({ ch, levelId, idx, done, onDone }) {
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState(null)
  const key = `${levelId}.${idx}`
  const correct = picked === ch.a
  return (
    <div className="bio">
      <button className="l" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }} onClick={() => setOpen((o) => !o)}>
        <span>{done[key] ? '✓ ' : ''}{ch.t}</span><span style={{ color: 'var(--text-3)' }}>{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="fade">
          <div className="t" style={{ marginTop: 6 }}>{ch.text}</div>
          <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text)' }}>{ch.q}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 7 }}>
            {ch.opts.map((o, i) => {
              const show = picked != null
              const cls = show ? (i === ch.a ? 'green' : i === picked ? 'red' : '') : ''
              return (
                <button key={i} className={`pill ${cls}`} style={{ justifyContent: 'flex-start', textTransform: 'none', letterSpacing: 0, fontSize: 12, padding: '7px 10px' }}
                  onClick={() => { setPicked(i); if (i === ch.a) onDone(key) }}>
                  {show && i === ch.a ? '✓ ' : show && i === picked ? '✗ ' : ''}{o}
                </button>
              )
            })}
          </div>
          {picked != null && <div className="prose" style={{ marginTop: 8, color: correct ? 'var(--green)' : 'var(--amber)', fontSize: 12 }}>{correct ? 'Correct — chapter complete.' : 'Not quite — the green one is right.'}</div>}
        </div>
      )}
    </div>
  )
}

export default function Academy() {
  const [done, setDone] = useLocalStorage('fish.academy', {})
  const markDone = (key) => setDone((d) => (d[key] ? d : { ...d, [key]: true }))
  const total = LEVELS.reduce((n, l) => n + l.chapters.length, 0)
  const completed = Object.keys(done).length

  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ LEARN</div>
      <h1 className="h1">ACADEMY</h1>
      <p className="lead">Learn to fish properly — five levels from your first cast to the science of angling. Answer each chapter's question to complete it.</p>

      <div className="panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, letterSpacing: 1, color: 'var(--text-3)', marginBottom: 6 }}>
          <span>OVERALL PROGRESS</span><span>{completed}/{total} · {Math.round((completed / total) * 100)}%</span>
        </div>
        <div className="bar" style={{ height: 8 }}><span style={{ width: `${Math.round((completed / total) * 100)}%` }} /></div>
      </div>

      {LEVELS.map((lv) => {
        const lvDone = lv.chapters.filter((_, i) => done[`${lv.id}.${i}`]).length
        return (
        <div className={`panel ${lv.cls}`} key={lv.id}>
          <div className="panel-h"><span className="ico">🎓</span><span className={`ttl ${lv.cls}`}>{lv.level} · {lv.title}</span><span className="meta" style={lvDone === lv.chapters.length ? { color: 'var(--green)' } : undefined}>{lvDone}/{lv.chapters.length}{lvDone === lv.chapters.length ? ' ✓' : ''}</span></div>
          {lv.chapters.map((ch, i) => (
            <Chapter key={i} ch={ch} levelId={lv.id} idx={i} done={done} onDone={markDone} />
          ))}
        </div>
        )
      })}
    </div>
  )
}
