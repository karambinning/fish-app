// Angler progression — the long-term arc. Computes rank, XP, milestones, the
// species collection (with counts + personal bests), streaks and today's tally,
// purely from what's saved on the device:
//   fish.catches (catch log) · fish.academy (lessons) · fish.today.steps (field ops)
import species from '../data/species.json'

export const RANKS = [
  { name: 'Dry Net', min: 0 },
  { name: 'First Cast', min: 20 },
  { name: 'Float Watcher', min: 55 },
  { name: 'Bank Regular', min: 110 },
  { name: 'Net Filler', min: 200 },
  { name: 'Angler', min: 320 },
  { name: 'All-Rounder', min: 480 },
  { name: 'River Reader', min: 680 },
  { name: 'Specimen Hunter', min: 900 },
  { name: 'Soar Master', min: 1200 },
]

// Rough grams from a free-text weight ("8 oz", "1 lb 4 oz", "120 g", "0.5 lb").
export function weightG(c) {
  if (!c || !c.weight) return 0
  const s = String(c.weight).toLowerCase()
  const lb = parseFloat((s.match(/([\d.]+)\s*lb/) || [])[1] || 0)
  const oz = parseFloat((s.match(/([\d.]+)\s*oz/) || [])[1] || 0)
  const g = parseFloat((s.match(/([\d.]+)\s*g/) || [])[1] || 0)
  return lb * 453.6 + oz * 28.35 + g || (parseFloat(s) || 0)
}

const dayBeforeUTC = (d) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() - 1); return x.toISOString().slice(0, 10) }

export function computeProgress(catches = [], academy = {}, todaySteps = {}) {
  const today = new Date().toISOString().slice(0, 10)
  const caughtIds = [...new Set(catches.map((c) => c.species))]
  const academyDone = Object.keys(academy).length
  const dates = [...new Set(catches.map((c) => c.date))]
  const sessions = dates.length
  const stepsDone = Object.values(todaySteps).filter(Boolean).length

  // per-species: count + personal best
  const speciesStats = {}
  const firstDate = {}
  let biggest = null
  for (const c of catches) {
    const st = (speciesStats[c.species] ||= { count: 0, pb: null, pbG: 0 })
    st.count++
    const w = weightG(c)
    if (w > st.pbG) { st.pbG = w; st.pb = c.weight || null }
    if (w > weightG(biggest || {})) biggest = c
    if (!firstDate[c.species] || c.date < firstDate[c.species]) firstDate[c.species] = c.date
  }

  // streak — consecutive days with a catch, ending today or yesterday
  const dateSet = new Set(dates)
  let streak = 0, cur = today
  if (!dateSet.has(cur)) cur = dayBeforeUTC(cur)
  while (dateSet.has(cur)) { streak++; cur = dayBeforeUTC(cur) }

  // today
  const todayCatches = catches.filter((c) => c.date === today)
  const newSpeciesToday = Object.entries(firstDate).filter(([, d]) => d === today).map(([id]) => id)
  const todayXp = todayCatches.length * 10 + newSpeciesToday.length * 25

  const hasSpecimen = catches.some((c) => weightG(c) >= 907) // 2 lb+

  const xp =
    catches.length * 10 +
    caughtIds.length * 25 +
    academyDone * 6 +
    stepsDone * 3 +
    sessions * 8 +
    streak * 5 +
    (hasSpecimen ? 50 : 0)

  let rankIdx = 0
  for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i].min) rankIdx = i
  const rank = RANKS[rankIdx]
  const next = RANKS[rankIdx + 1] || null
  const xpToNext = next ? next.min - xp : 0
  const pctToNext = next ? Math.min(100, Math.round(((xp - rank.min) / (next.min - rank.min)) * 100)) : 100

  const milestones = [
    { id: 'licence', label: 'Sorted your rod licence', done: !!todaySteps.licence, xp: '+3' },
    { id: 'firstcast', label: 'Worked through the field plan', done: stepsDone >= 6, xp: '+18' },
    { id: 'firstfish', label: 'Caught your first fish', done: catches.length >= 1, xp: '+35' },
    { id: 'three', label: 'Caught 3 different species', done: caughtIds.length >= 3, xp: '+75' },
    { id: 'five', label: 'Caught 5 different species', done: caughtIds.length >= 5, xp: '+120' },
    { id: 'log10', label: 'Logged 10 catches', done: catches.length >= 10, xp: '+100' },
    { id: 'log25', label: 'Logged 25 catches', done: catches.length >= 25, xp: '+200' },
    { id: 'specimen', label: 'Landed a 2 lb+ specimen', done: hasSpecimen, xp: '+150' },
    { id: 'streak3', label: 'Fished 3 days running', done: streak >= 3, xp: '+60' },
    { id: 'academy', label: 'Completed 5 Academy lessons', done: academyDone >= 5, xp: '+30' },
    { id: 'sessions5', label: 'Fished 5 sessions', done: sessions >= 5, xp: '+40' },
    { id: 'collection', label: `Collected all ${species.length} species`, done: caughtIds.length >= species.length, xp: '+250' },
  ]
  const goals = milestones.filter((m) => !m.done).slice(0, 3)

  return {
    xp, rank, rankIdx, next, xpToNext, pctToNext,
    caughtIds, academyDone, sessions, stepsDone,
    totalCatches: catches.length, totalSpecies: species.length,
    speciesStats, streak, todayCatches: todayCatches.length, todayXp, biggest, hasSpecimen,
    milestones, goals,
  }
}
