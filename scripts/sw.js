const prefix = 'sac-timetable-'
const version = prefix + '__VERSION__'
const assets = new Set(/* ASSETS */)

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(
    [...assets].map(path => new Request(path, { cache: 'reload' }))
  )))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== version)
      .map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  if (request.mode === 'navigate' && ['/', '/index.html'].includes(url.pathname)) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request)
        if (response.ok) return response
      } catch { /* Fall back to the last complete build. */ }
      const cache = await caches.open(version)
      return (await cache.match('/index.html')) || Response.error()
    })())
  } else if (assets.has(url.pathname) && !url.search) {
    event.respondWith(caches.open(version).then(async cache =>
      (await cache.match(url.pathname)) || fetch(request)))
  }
})
