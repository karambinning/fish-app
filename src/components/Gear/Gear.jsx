import { useLocalStorage } from '../../hooks/useLocalStorage.js'

// Beginner-first gear guide. Starter kit prioritised; budget tiers below.
const STARTER = [
  { item: 'Rod', detail: 'A 10–13ft float/match rod — or the new rod you already have. One rod does everything to start.', price: 'have it' },
  { item: 'Reel + line', detail: 'A small fixed-spool reel loaded with 3–4 lb monofilament. Perfect for silverfish.', price: '£15–25' },
  { item: 'Hooks to nylon', detail: 'Ready-tied size 16–18 barbless hooks — no knot-tying needed to start.', price: '£2' },
  { item: 'Floats', detail: 'A few small wagglers + insert floats for canal/river.', price: '£3' },
  { item: 'Split shot', detail: 'A dispenser of mixed sizes (no.4–no.8) to "shot" the float.', price: '£2' },
  { item: 'Disgorger / forceps', detail: 'To remove the hook quickly and safely. Essential.', price: '£1–4' },
  { item: 'Landing net + bank stick', detail: 'A small net saves lost fish and protects them.', price: '£8–15' },
  { item: 'Bait', detail: 'A pint of maggots is the #1 starter bait. Or bread + sweetcorn from any shop.', price: '£3' },
  { item: 'Bits', detail: 'Plummet (find the depth), bait box, scissors, a towel, plastic bag for litter.', price: '£5' },
]

const TIERS = [
  { tier: 'STARTER · under £30', cls: 'green', text: 'One float rod + reel combo, ready-tied hooks, a handful of floats and shot, a disgorger, a small net, and maggots. This catches fish from day one. Many shops sell a complete "start to fish" kit for ~£25.' },
  { tier: 'DEVELOPING · £30–100', cls: 'amber', text: 'A dedicated match/feeder rod, a smoother reel, a pole/whip for close work, a seat box or bucket, a wider bait range (casters, hemp, groundbait) and a proper rod holdall.' },
  { tier: 'SERIOUS · £100+', cls: 'cyan', text: 'Specimen or specialist gear: feeder/carp/lure rods, bite alarms, bait runner reels, electronic scales, weigh sling, unhooking mat, bivvy. Bought as you specialise into carp, barbel or predators.' },
]

const TYPES = [
  { name: 'Float fishing', for: 'Roach, perch, rudd, gudgeon — the beginner core', kit: 'Float rod, waggler/stick floats, light line, small hooks, maggots/bread' },
  { name: 'Feeder / ledger', for: 'Bream, tench, carp at range', kit: 'Feeder rod, quivertip, feeder + groundbait, slightly stronger line' },
  { name: 'Lure fishing', for: 'Perch and pike — active, roving', kit: 'Lure rod, braid, wire trace for pike, soft plastics/spinners' },
  { name: 'Carp / specimen', for: 'Big carp', kit: 'Carp rod, bite alarm, hair-rig, boilies, landing mat' },
]

export default function Gear() {
  const [checked, setChecked] = useLocalStorage('fish.shoppingList', {})
  const toggle = (item) => setChecked((c) => ({ ...c, [item]: !c[item] }))
  const got = STARTER.filter((g) => checked[g.item]).length
  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ KIT</div>
      <h1 className="h1">GEAR GUIDE</h1>
      <p className="lead">Everything you actually need to start — and nothing you don't. A complete beginner setup costs about the price of a takeaway. Tap items off as you buy them.</p>

      <div className="panel green">
        <div className="panel-h"><span className="ico">✅</span><span className="ttl green">Shopping list · starter kit (~£20–30)</span><span className="meta">{got}/{STARTER.length} GOT</span></div>
        {STARTER.map((g) => {
          const on = !!checked[g.item]
          return (
            <button key={g.item} onClick={() => toggle(g.item)} style={{ display: 'flex', gap: 11, width: '100%', textAlign: 'left', alignItems: 'flex-start', padding: '9px 0', borderBottom: '1px solid var(--line)' }}>
              <span style={{ width: 20, height: 20, flexShrink: 0, border: `1px solid ${on ? 'var(--green)' : 'var(--border-2)'}`, background: on ? 'rgba(0,255,136,0.12)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'var(--green)', marginTop: 1 }}>{on ? '✓' : ''}</span>
              <span style={{ flex: 1, fontSize: 12.5, color: on ? 'var(--text-3)' : 'var(--text-2)', textDecoration: on ? 'line-through' : 'none' }}><b style={{ color: on ? 'var(--text-3)' : 'var(--text)' }}>{g.item}</b> — {g.detail}</span>
              <span className="v green" style={{ fontSize: 12, flexShrink: 0 }}>{g.price}</span>
            </button>
          )
        })}
      </div>

      <div className="sec-label">Budget tiers</div>
      {TIERS.map((t) => (
        <div className={`panel ${t.cls}`} key={t.tier}>
          <div className="panel-h"><span className="ico">▣</span><span className={`ttl ${t.cls}`}>{t.tier}</span></div>
          <p className="prose">{t.text}</p>
        </div>
      ))}

      <div className="sec-label">Methods at a glance</div>
      <div className="panel">
        {TYPES.map((t) => (
          <div className="bio" key={t.name}>
            <div className="l">{t.name}</div>
            <div className="t"><b>Best for:</b> {t.for}<br /><b>Kit:</b> {t.kit}</div>
          </div>
        ))}
      </div>

      <div className="notice">
        <b>Hook sizes demystified:</b> the bigger the number, the smaller the hook. A size 18–16 suits maggots and small fish; 12–10 for corn/bread and bigger fish; 8 and lower for carp baits. <b>Barbless</b> hooks are kinder to fish and far easier to unhook — ideal for beginners.
      </div>
    </div>
  )
}
