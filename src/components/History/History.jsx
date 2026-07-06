const TIMELINE = [
  { year: '40,000 BCE', text: 'Earliest evidence of fishing — bone hooks (gorges) and cave art depicting fish. Humans have always followed the water.' },
  { year: '~1000 BCE', text: 'Iron fish hooks come into use in Britain. Fishing shifts from pure survival toward craft.' },
  { year: '1496', text: 'Dame Juliana Berners publishes the Treatyse of Fysshynge with an Angle — the first English work on angling, covering rods, lines and seasons.' },
  { year: '1653', text: 'Izaak Walton publishes The Compleat Angler — a meditation on fishing and nature that became one of the most reprinted books in the English language.' },
  { year: '1778', text: 'The Loughborough Navigation makes the River Soar navigable, reshaping the local waters that anglers fish to this day.' },
  { year: '1865', text: 'Loughborough Soar Angling Society is founded — still controlling river, canal and stillwater fisheries between Sileby and Kegworth.' },
  { year: '1970s', text: 'Perch disease sweeps through UK waters, devastating perch populations before they slowly recover.' },
  { year: '1990s', text: 'Zander spread through Midlands canals — a non-native predator that remains controversial among anglers and conservationists.' },
  { year: 'Today', text: 'Over a million rod licences are held in England each year. On the Soar, stocked barbel fingerlings are re-establishing a once-famous run.' },
]

export default function History() {
  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ HERITAGE</div>
      <h1 className="h1">HISTORY</h1>
      <p className="lead">Angling is one of humanity's oldest pursuits — and the River Soar has its own deep story.</p>

      <div className="panel">
        {TIMELINE.map((e, i) => (
          <div className="bio" key={i}>
            <div className="l" style={{ color: 'var(--cyan)' }}>{e.year}</div>
            <div className="t">{e.text}</div>
          </div>
        ))}
      </div>

      <div className="notice amber">
        <b>Local legend:</b> Richard III is said to have fished the River Soar near Leicester before the Battle of Bosworth in 1485 — the same river system you can fish today.
      </div>
    </div>
  )
}
