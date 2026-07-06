import { ReelAnatomy, BailClose } from './ReelDiagram.jsx'

// The single most common cause is closing the bail by winding the handle,
// which traps a loose loop that becomes a "wind knot". Line twist and an
// overfilled spool are the other big culprits.
const CAUSES = [
  {
    cause: 'You close the bail by winding the handle',
    why: 'Winding the handle to flip the bail shut leaves a loose loop of line hanging off the spool. The next cast pulls it tight into a "wind knot".',
    fix: 'After EVERY cast, close the bail with your free hand (flip the metal arm over), THEN wind to tighten. This is the #1 fix.',
    rate: 'lo',
  },
  {
    cause: 'You wind slack/loose line onto the spool',
    why: 'Loose coils bury under tighter ones, then spring off in a clump on the next cast.',
    fix: 'Keep the line under tension as you reel: pinch it lightly against the rod with two fingers, or keep a bend in the rod. Never wind in totally slack line.',
    rate: 'lo',
  },
  {
    cause: 'Line twist (loaded on wrong)',
    why: 'If the new line went onto the spool the wrong way it stores twist; it then springs into coils and loops off the lip.',
    fix: 'Re-load it: lay the filler spool label-up on the floor and reel so the line comes off the same way it sits. To remove existing twist, let 20–30 m of hookless line trail downstream (or behind a slow walk), then reel it back under tension.',
    rate: 'med',
  },
  {
    cause: 'Spool is overfilled',
    why: 'Line filled right to the lip jumps off in loose loops on its own.',
    fix: 'Fill to about 3 mm below the spool lip — no more. If overfilled, strip a few metres off.',
    rate: 'med',
  },
  {
    cause: 'Bail not fully open / line off the roller when casting',
    why: 'If the bail is half-open or the line isn\'t seated on the line roller, it snatches and loops.',
    fix: 'Open the bail until it clicks fully over. Check the line sits in the little line roller, not over the back of the bail.',
    rate: 'med',
  },
]

const STEPS = [
  { t: 'Mount the reel', d: 'Slot the reel foot into the reel seat under the handle and tighten the locking ring fully so it can\'t twist or wobble.' },
  { t: 'Load line without twist', d: 'Lay the new line\'s filler spool flat on the floor, label facing up. Open the bail, tie the line to the spool, close the bail by hand, and wind slowly with light tension. Stop ~3 mm below the lip.' },
  { t: 'Thread every ring', d: 'Open the bail, pull line off, and thread it through EVERY guide from reel to tip — missing one causes snatching. Make sure the line sits on the line roller.' },
  { t: 'Set the drag', d: 'Turn the front drag knob until you can pull line off by hand with firm, steady pressure — not locked solid. The drag gives line to a lunging fish so it doesn\'t snap.' },
  { t: 'Cast clean', d: 'Open the bail FULLY. Trap the line under your index finger against the spool lip. Swing the rig out gently underarm and lift your finger to release. For your first sessions you barely need to cast — just lower it in the margin.' },
  { t: 'Close bail by hand + tighten', d: 'The golden rule: flip the bail over with your hand, then wind to take up the slack. Never wind it shut.' },
]

export default function Setup({ onNavigate }) {
  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ KIT</div>
      <h1 className="h1">RIG &amp; REEL CLINIC</h1>
      <p className="lead">Set your rod up so it doesn&rsquo;t tangle. If your line keeps looping off at the bail, the fix is almost always here — read the diagnostic first.</p>

      {/* THE FIX — diagnostic first */}
      <div className="panel red">
        <div className="panel-h"><span className="ico">🛠</span><span className="ttl red">Tangling at the bail? Fix it</span><span className="meta">MOST COMMON ISSUE</span></div>
        <div style={{ maxWidth: 340, margin: '0 auto 12px' }}><BailClose /></div>
        {CAUSES.map((c, i) => (
          <div className="trow" key={i} style={{ alignItems: 'flex-start' }}>
            <div className="tlead">
              <div className="tname">{i + 1}. {c.cause}</div>
              <div className="tdesc"><b style={{ color: 'var(--text-2)' }}>Why:</b> {c.why}<br /><b style={{ color: 'var(--green)' }}>Fix:</b> {c.fix}</div>
            </div>
          </div>
        ))}
        <div className="notice green" style={{ marginTop: 12, marginBottom: 0 }}><b>If you do one thing:</b> close the bail with your hand after every cast and keep the line tight as you reel. That alone cures most beginner tangles.</div>
      </div>

      {/* REEL ANATOMY */}
      <div className="panel">
        <div className="panel-h"><span className="ico">⚙</span><span className="ttl cyan">Know your reel</span></div>
        <div style={{ maxWidth: 360, margin: '0 auto' }}><ReelAnatomy /></div>
        <p className="prose" style={{ marginTop: 8 }}>The <b>bail arm</b> opens to cast and traps the line to wind. The <b>line roller</b> is the small wheel the line must sit on. The <b>drag knob</b> sets how easily a fish can pull line off. Fill the <b>spool</b> to ~3 mm below the lip.</p>
      </div>

      {/* SETUP STEPS */}
      <div className="sec-label">▸ Set it up right — 6 steps</div>
      {STEPS.map((s, i) => (
        <div className="step" key={i}>
          <div className="step-num">{i + 1}</div>
          <div className="step-body">
            <div className="step-title">{s.t}</div>
            <div className="step-text">{s.d}</div>
          </div>
        </div>
      ))}

      {/* FIRST AID */}
      <div className="panel amber">
        <div className="panel-h"><span className="ico">➕</span><span className="ttl amber">On the bank: a tangle right now</span></div>
        <div className="bio"><div className="l">Small loop / wind knot</div><div className="t">Open the bail, gently tease the loop out with your fingers — don&rsquo;t pull it tight. Then close the bail by hand and wind down under tension.</div></div>
        <div className="bio"><div className="l">Bad twist (line in coils)</div><div className="t">Take the hook/rig off, pay out 20–30 m downstream (or walk it out), then reel back slowly under finger tension. The flow straightens the twist.</div></div>
        <div className="bio"><div className="l">It keeps happening</div><div className="t">Spool is probably overfilled or the line is old/too heavy. Strip to 3 mm below the lip; for small fish use fresh 3–4 lb mono. Check the bail spring snaps fully shut.</div></div>
      </div>

      <button className="cta block" onClick={() => onNavigate('today')}>← Back to today&rsquo;s plan</button>
    </div>
  )
}
