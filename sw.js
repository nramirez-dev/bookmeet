// BookMeet: guarda la app en el celular para que abra aunque falle el wifi.
const CACHE = 'bookmeet-v2';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.open(CACHE).then((c) =>
      c.match(e.request).then((hit) => {
        const net = fetch(e.request)
          .then((r) => {
            if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone());
            return r;
          })
          .catch(() => hit);
        return hit || net;
      })
    )
  );
});
