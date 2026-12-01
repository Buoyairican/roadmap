/* Offline support. Network first, so a fixed link reaches everyone on the next
   load; the cache only answers when the network is slow or gone. */
const VERSION = 'bap-v1';
const CORE = [
  './',
  'index.html',
  'assets/app.css',
  'assets/app.js',
  'data/roadmaps.json',
  'assets/fonts/manrope-latin.woff2',
  'assets/fonts/doto-latin-800.woff2',
  'assets/icon.svg',
  'manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function networkFirst(request) {
  return caches.open(VERSION).then((cache) => {
    const network = fetch(request).then((res) => {
      if (res && res.ok) cache.put(request, res.clone());
      return res;
    });
    const fallback = new Promise((resolve) => {
      setTimeout(() => cache.match(request, { ignoreSearch: true }).then((hit) => hit && resolve(hit)), 3500);
    });
    return Promise.race([network, fallback]).catch(() =>
      cache.match(request, { ignoreSearch: true }).then((hit) => hit || cache.match('index.html'))
    );
  });
}

function cacheFirst(request) {
  return caches.open(VERSION).then((cache) =>
    cache.match(request).then((hit) => hit || fetch(request).then((res) => {
      if (res && res.ok) cache.put(request, res.clone());
      return res;
    }))
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/assets/fonts/')) {
    event.respondWith(cacheFirst(request));
    return;
  }
  event.respondWith(networkFirst(request));
});
