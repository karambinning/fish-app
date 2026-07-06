// FISH service worker — runtime cache of the app shell so it works offline
// after first load. Cross-origin requests (weather, river, map tiles, photos)
// are left to the network and fail gracefully when offline.
const CACHE = 'fish-v1'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return // don't intercept APIs/tiles

  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(request)
      const network = fetch(request)
        .then((resp) => { if (resp && resp.ok) cache.put(request, resp.clone()); return resp })
        .catch(() => cached)
      return cached || network
    }),
  )
})
