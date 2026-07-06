// Real field data from the 2 June 2026 session (HB57 delta brief):
// 3 perch + 1 roach at Canal Basin Bridge, Loughborough — maggots on a float,
// all from the slack LEFT bank once the float was set deeper. Seeded once so
// the Journal/Progression start with this genuine catch.
const SEED_KEY = 'fish.seeded.v1'
const base = new Date('2026-06-02T17:30:00').getTime()

export const SEED_CATCHES = [
  { id: 'seed-perch-1', t: base, date: '2026-06-02', species: 'perch', weight: '', length: '', location: 'loughborough-canal-basin', bait: 'Maggot', method: 'Float', notes: 'Canal Basin Bridge — slack LEFT bank. Shallow float = nothing; going deeper triggered the bite.' },
  { id: 'seed-perch-2', t: base + 12 * 60000, date: '2026-06-02', species: 'perch', weight: '', length: '', location: 'loughborough-canal-basin', bait: 'Maggot', method: 'Float', notes: 'Same slack ambush spot, deeper float.' },
  { id: 'seed-perch-3', t: base + 26 * 60000, date: '2026-06-02', species: 'perch', weight: '', length: '', location: 'loughborough-canal-basin', bait: 'Maggot', method: 'Float', notes: 'Third perch — left bank calm water, away from the main flow.' },
  { id: 'seed-roach-1', t: base + 40 * 60000, date: '2026-06-02', species: 'roach', weight: '', length: '', location: 'loughborough-canal-basin', bait: 'Maggot', method: 'Float', notes: 'Roach on maggot once the depth was right.' },
]

export function seedOnce() {
  try {
    if (localStorage.getItem(SEED_KEY)) return
    const cur = JSON.parse(localStorage.getItem('fish.catches') || '[]')
    const ids = new Set(cur.map((c) => c.id))
    const add = SEED_CATCHES.filter((c) => !ids.has(c.id))
    localStorage.setItem('fish.catches', JSON.stringify([...add, ...cur]))
    localStorage.setItem(SEED_KEY, '1')
  } catch { /* ignore */ }
}
