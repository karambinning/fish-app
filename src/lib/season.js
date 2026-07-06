// Statutory coarse-fish close season on RIVERS in England: 15 March – 15 June
// (inclusive). Canals and most stillwaters have NO statutory close season,
// though individual fisheries may set their own. This keeps the app honest
// about where you can legally fish *today*.
export function riverSeason(date = new Date()) {
  const m = date.getMonth() // 0=Jan
  const d = date.getDate()
  const afterStart = m > 2 || (m === 2 && d >= 15)
  const beforeEnd = m < 5 || (m === 5 && d <= 15)
  const closed = afterStart && beforeEnd
  return {
    closed,
    label: closed ? 'RIVER CLOSE SEASON' : 'RIVERS OPEN',
    detail: closed
      ? 'Rivers are closed for coarse fishing until 16 June. Canals and stillwaters stay open.'
      : 'Rivers are open. Observe any individual fishery rules.',
  }
}

// Water type per venue → drives close-season availability.
export const SPOT_TYPE = {
  'loughborough-canal-basin': 'canal',
  'loughborough-canal': 'canal',
  'bishops-meadow': 'canal',      // LSAS navigation section — open all year
  'zouch-cut': 'canal',           // Zouch Cut — LSAS canal section
  'barrow-on-soar': 'river',
  'pillings-lock': 'river',
  'sileby-mill': 'river',
  'stonebow-pool': 'stillwater',
  'stanford-reservoir': 'stillwater',
  'swithland-reservoir': 'stillwater',
  'cropston-reservoir': 'stillwater',
  'groby-pool': 'stillwater',
}

// Is this venue fishable today, given the river close season?
export function spotOpen(spotId, season = riverSeason()) {
  const type = SPOT_TYPE[spotId] || 'river'
  if (type === 'river' && season.closed) return false
  return true
}

export const TYPE_LABEL = { canal: 'Canal · open all year', stillwater: 'Stillwater · open all year', river: 'River' }
