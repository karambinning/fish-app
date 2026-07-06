import { useState, useEffect } from 'react'

// Pulls live, open, no-key data for a species (keyed off its Latin name):
//  · Wikipedia REST summary — overview text + photo (CORS-enabled)
//  · iNaturalist taxa       — CC-licensed photo + observation count + attribution
//  · GBIF                   — Great Britain occurrence count (records logged)
// All graceful: anything that fails just stays null and the dossier still works offline.
export function useSpeciesIntel(latinName) {
  const [intel, setIntel] = useState({ loading: true, wiki: null, photo: null, inatObs: null, gbifGB: null, wikiUrl: null })

  useEffect(() => {
    if (!latinName) return
    let alive = true
    const underscore = latinName.replace(/ /g, '_')
    const enc = encodeURIComponent(latinName)
    setIntel({ loading: true, wiki: null, photo: null, inatObs: null, gbifGB: null, wikiUrl: null })

    const wiki = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${underscore}`)
      .then((r) => (r.ok ? r.json() : null)).catch(() => null)
    const inat = fetch(`https://api.inaturalist.org/v1/taxa?q=${enc}&rank=species&per_page=1`)
      .then((r) => (r.ok ? r.json() : null)).catch(() => null)
    const gbif = fetch(`https://api.gbif.org/v1/occurrence/search?scientificName=${enc}&country=GB&limit=0`)
      .then((r) => (r.ok ? r.json() : null)).catch(() => null)

    Promise.all([wiki, inat, gbif]).then(([w, i, g]) => {
      if (!alive) return
      const taxon = i?.results?.[0]
      const dp = taxon?.default_photo
      const wikiThumb = w?.thumbnail?.source || w?.originalimage?.source
      setIntel({
        loading: false,
        wiki: w?.extract || null,
        wikiUrl: w?.content_urls?.desktop?.page || null,
        photo: dp ? { url: dp.medium_url || dp.url, attribution: dp.attribution, source: 'iNaturalist' }
          : (wikiThumb ? { url: wikiThumb, attribution: 'Wikimedia Commons', source: 'Wikipedia' } : null),
        inatObs: taxon?.observations_count ?? null,
        gbifGB: g?.count ?? null,
      })
    })

    return () => { alive = false }
  }, [latinName])

  return intel
}

export const fmtNum = (n) => (n == null ? '—' : n.toLocaleString('en-GB'))
