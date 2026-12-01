// Działa offline: najpierw sieć (świeża wersja), bez zasięgu – z pamięci.
const CACHE = 'jadloplan-v5';
const FILES = ['tryb-testowy.js', './', 'index.html', 'style.css', 'app.js', 'products.js', 'samples.js', 'manifest.webmanifest', 'icons/icon-512.png', 'polityka-prywatnosci.html', 'regulamin.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return res; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
