export default function Rules() {
  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ LAW</div>
      <h1 className="h1">RULES & LICENCE</h1>
      <p className="lead">Fish legally and ethically. Two things you must sort before casting: an EA rod licence, and the local water's permit.</p>

      <div className="panel red">
        <div className="panel-h"><span className="ico">⚠</span><span className="ttl red">1 · Environment Agency rod licence</span></div>
        <p className="prose" style={{ marginBottom: 10 }}>Required by law for anyone <b>13 or over</b> fishing for coarse fish, trout, salmon or eel with rod and line in England &amp; Wales. Fishing without one risks a fine of up to <b>£2,500</b>.</p>
        <div className="kv"><span className="k">1-day coarse/trout</span><span className="v green">£7.30</span></div>
        <div className="kv"><span className="k">8-day</span><span className="v">£14.70</span></div>
        <div className="kv"><span className="k">12-month (annual)</span><span className="v">£36.80</span></div>
        <div className="kv"><span className="k">Annual 3-rod</span><span className="v">£55.30</span></div>
        <div className="kv"><span className="k">Concession (66+/disabled)</span><span className="v">£24.50</span></div>
        <div className="kv"><span className="k">Under 13</span><span className="v green">Free — none needed</span></div>
        <div className="kv"><span className="k">Age 13–16</span><span className="v green">Free — but must apply</span></div>
        <a className="cta block" style={{ marginTop: 12 }} href="https://www.gov.uk/fishing-licences/buy-a-fishing-licence" target="_blank" rel="noreferrer">Buy your licence at gov.uk →</a>
      </div>

      <div className="panel amber">
        <div className="panel-h"><span className="ico">🎟</span><span className="ttl amber">2 · Local fishery permit</span></div>
        <p className="prose">The rod licence is your right to fish; the <b>permit</b> is permission to fish a particular water. Most Loughborough spots are controlled by <b>Loughborough Soar Angling Society</b> — get a day or season ticket before you fish. Reservoirs (Swithland, Cropston) and Groby Pool (an SSSI) have their own, often restricted, access — always check first.</p>
      </div>

      <div className="panel green">
        <div className="panel-h"><span className="ico">📋</span><span className="ttl green">LSAS rules — what you must know</span><span className="meta">SOAR AS</span></div>
        <div className="bio"><div className="l">Tickets</div><div className="t">Carry a season ticket OR a day ticket at all times — <b>not sold on the bank</b>. Buy from Netbuster&rsquo;s (34 Lisle St, Loughborough), Soar Tackle (Kegworth) or Raygill (Syston), or use the <b>LSAS E-day ticket</b> on your phone. No ticket = asked to leave.</div></div>
        <div className="bio"><div className="l">Hours</div><div className="t">Day tickets are <b>strictly dawn till dusk</b>. <b>No night fishing</b> on day tickets, and never on the canals. Stonebow Pool is <b>7am–dusk only</b>.</div></div>
        <div className="bio"><div className="l">Close season</div><div className="t">All waters shut 15 Mar–15 June <b>except the canals, which stay open all year</b>. No eel or trout fishing in the closed season.</div></div>
        <div className="bio"><div className="l">Gear</div><div className="t">Max 3 rods. Use a <b>suitable landing net</b>, and an <b>unhooking mat</b> for specimen fish (barbel, pike, tench, carp).</div></div>
        <div className="bio"><div className="l">Bait</div><div className="t">Bloodworm &amp; joker only from <b>1 Nov–14 Mar, canals only</b>. Otherwise standard baits.</div></div>
        <div className="bio"><div className="l">Fish care</div><div className="t"><b>All fish must be returned alive.</b> Nothing may be taken.</div></div>
        <div className="bio"><div className="l">Conduct</div><div className="t">No fires, no dogs, no bank digging or branch cutting. Take all litter and line home. Shut gates. Don&rsquo;t crowd other anglers.</div></div>
      </div>

      <div className="panel">
        <div className="panel-h"><span className="ico">📅</span><span className="ttl cyan">Close seasons</span></div>
        <div className="kv"><span className="k">Rivers &amp; streams</span><span className="v">15 March – 15 June (no coarse fishing — mandatory)</span></div>
        <div className="kv"><span className="k">Canals</span><span className="v">No statutory close season*</span></div>
        <div className="kv"><span className="k">Still waters (lakes)</span><span className="v">No national close season*</span></div>
        <p className="prose" style={{ marginTop: 10 }}>*Individual fisheries and clubs may impose their own close seasons or rules — always check the water's own byelaws.</p>
      </div>

      <div className="panel green">
        <div className="panel-h"><span className="ico">🐟</span><span className="ttl green">Fish welfare & the unwritten rules</span></div>
        <div className="bio"><div className="l">Always return coarse fish alive</div><div className="t">Wet your hands, use a landing net and disgorger/forceps, support the fish in the water and let it swim off. Barbless hooks help.</div></div>
        <div className="bio"><div className="l">Size & take limits</div><div className="t">National byelaws limit how many fish you may take (and most coarse anglers take none). Pike are best released; minimum ~65cm is a sensible self-imposed limit.</div></div>
        <div className="bio"><div className="l">Leave no trace</div><div className="t">Take every scrap of line and litter home — discarded line and hooks kill swans, ducks and other wildlife.</div></div>
        <div className="bio"><div className="l">Respect others</div><div className="t">Keep noise down, don't crowd another angler's swim, and follow any keepnet and bait restrictions.</div></div>
      </div>
    </div>
  )
}
