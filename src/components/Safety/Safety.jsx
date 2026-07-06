const HAZARDS = [
  {
    h: 'Hook in your finger',
    cls: 'red',
    body: (
      <>
        <p>If a barbed hook goes past the barb, <b>don&rsquo;t pull it straight back out</b>. For a shallow hook-hold the safest field method is the <b>string-pull</b>: press the eye of the hook down against the skin, loop a strong line around the bend, and give a sharp tug along the line of the shank while pressing down — it backs out the way it went in.</p>
        <p><b>See a doctor / minor injuries unit</b> if it&rsquo;s deep, near a joint/eye, won&rsquo;t move, or you&rsquo;re unsure. Check your tetanus is up to date. <b>Barbless hooks</b> avoid the problem entirely — use them.</p>
      </>
    ),
  },
  {
    h: 'Water & banks',
    cls: 'amber',
    body: <p>Banks are slippery and can be undercut. Stay back from steep or crumbling edges, never wade, and take extra care in the dark or alone. <b>Tell someone where you are</b> and carry a charged phone. If someone falls in: <b>call 999, shout, reach or throw — don&rsquo;t jump in.</b></p>,
  },
  {
    h: 'Overhead power lines',
    cls: 'red',
    body: <p>A carbon rod conducts electricity. <b>Never set up or cast under or near overhead power lines</b> — electricity can arc without contact. Look up before you tackle up.</p>,
  },
  {
    h: 'Weil&rsquo;s disease (leptospirosis)',
    cls: 'amber',
    body: <p>Spread via rat urine in fresh water. <b>Cover any cuts</b>, don&rsquo;t put line or fingers in your mouth, and <b>wash your hands</b> before eating. Flu-like symptoms in the days after a session? Tell your doctor you&rsquo;ve been near fresh water.</p>,
  },
  {
    h: 'Handling fish safely',
    cls: 'cyan',
    body: <p>Wet your hands first. <b>Pike and zander have many sharp teeth</b> — use forceps and a wire trace, and learn the chin-grip before targeting them. Big perch have a spiny dorsal; lay it flat as you grip. Support every fish over an unhooking mat or wet grass, never on hard ground.</p>,
  },
  {
    h: 'Sun, cold & kit',
    cls: 'cyan',
    body: <p>Long sessions mean sun and dehydration in summer, and hypothermia risk in winter — dress for the whole day and bring water and food. A small first-aid kit, sun cream and a hat live in the tackle bag.</p>,
  },
]

export default function Safety() {
  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ SAFETY</div>
      <h1 className="h1">SAFETY &amp; FIRST AID</h1>
      <p className="lead">Fishing is very safe, but a few things are worth knowing before you go — especially handling hooks and water.</p>
      {HAZARDS.map((x) => (
        <div className={`panel ${x.cls}`} key={x.h}>
          <div className="panel-h"><span className="ico">⚠</span><span className={`ttl ${x.cls}`}>{x.h}</span></div>
          <div className="prose">{x.body}</div>
        </div>
      ))}
      <div className="notice red"><b>Emergency: 999.</b> For non-emergencies, NHS 111. Tell them your location — the what3words app gives a precise 3-word grid reference for the exact spot on the bank.</div>
    </div>
  )
}
