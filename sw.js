const CACHE_VERSION = 'seoul-guide-v6';

// Pre-cache all 12 HTML pages and core static assets (~550 KB total) so
// every itinerary page opens instantly even without network access.
const CORE_ASSETS = [
  './',
  './index.html',
  './food.html',
  './tax-refund.html',
  './bars.html',
  './checklist.html',
  './photo.html',
  './beauty.html',
  './cvs.html',
  './daiso.html',
  './delivery.html',
  './duty-free.html',
  './olive-young.html',
  './manifest.webmanifest',
  './assets/style.css?v=20',
  './assets/app.js?v=15',
  './assets/maps.js?v=55',
  './assets/vendor/leaflet.css',
  './assets/vendor/leaflet.js',
  './assets/favicon.svg',
  './assets/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('seoul-guide-') && key !== CACHE_VERSION)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Images: cache-first, populate cache on first view so repeat loads are instant.
  if (url.pathname.includes('/assets/images/')) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok && response.type === 'basic') {
          cache.put(request, response.clone());
        }
        return response;
      })
    );
    return;
  }

  // Pages & core assets: stale-while-revalidate for instant open + background updates.
  event.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
      const networkPromise = fetch(request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            cache.put(request, response.clone());
          }
          return response;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }

      const fresh = await networkPromise;
      if (fresh) return fresh;

      if (request.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      return Response.error();
    })
  );
});
