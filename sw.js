const CACHE_NAME = 'buku-perawat-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './icon.svg',
  './JS/formulas.js',
  './JS/engine.js',
  './JS/p-infus-dosis.js',
  './JS/p-o2-gula.js',
  './JS/p-rumus-lab.js',
  './JS/p-darurat-praktik.js',
  './JS/p-askep.js',
  './JS/p-neonatus.js',
  './JS/app.js'
];

// Install: simpan semua file inti ke cache perangkat
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate: bersihkan cache versi lama jika ada pembaruan
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Fetch: Stale-While-Revalidate (buka instan dari cache, update diam-diam saat ada internet)
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      const networkFetch = fetch(event.request).then(res => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return res;
      }).catch(() => cached || caches.match('./index.html'));

      return cached || networkFetch;
    })
  );
});