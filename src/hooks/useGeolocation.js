import { useState, useEffect } from 'react'

// Live device GPS (watchPosition). Used to centre conditions & the map on
// wherever you actually are — not just Loughborough. Needs HTTPS (GitHub
// Pages) or localhost. Falls back gracefully if denied/unavailable.
export function useGeolocation(enabled = true) {
  const [pos, setPos] = useState({ loading: true, lat: null, lon: null, accuracy: null, error: null })

  useEffect(() => {
    if (!enabled || typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setPos((p) => ({ ...p, loading: false, error: 'unavailable' }))
      return
    }
    const id = navigator.geolocation.watchPosition(
      (p) => setPos({ loading: false, lat: p.coords.latitude, lon: p.coords.longitude, accuracy: p.coords.accuracy, error: null }),
      (e) => setPos((p) => ({ ...p, loading: false, error: e.message })),
      { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 },
    )
    return () => navigator.geolocation.clearWatch(id)
  }, [enabled])

  return pos
}
