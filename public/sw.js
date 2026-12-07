const C = 'moldavie-v2';
const PRE = ['/', '/manifest.json', '/moldavie-fiches.js', '/icon-192.png', '/icon-512.png',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
const put = (r, x) => { if (x.ok || x.type === 'opaque') { const c = x.clone(); caches.open(C).then(k => k.put(r, c)); } return x; };
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => Promise.allSettled(PRE.map(u => c.add(u))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), own = u.origin === location.origin;
  if (r.method !== 'GET' || (own && u.pathname.startsWith('/api'))) return;
  if (u.hostname === 'unpkg.com') { // Leaflet : cache d'abord
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => put(r, x)))); return; }
  if (!own && u.hostname !== 'tile.openstreetmap.org') return; // le reste (Wikipédia, routage) passe tel quel
  e.respondWith(fetch(r).then(x => put(r, x))
    .catch(() => caches.match(r).then(m => m || (own ? caches.match('/') : Response.error()))));
});
