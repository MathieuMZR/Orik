// Orik : fonctionnement hors ligne. Aucune donnée personnelle n'est envoyée ni stockée ici.
const VERSION = 'orik-v3';
const SHELL = [
  './', 'index.html', 'style.css', 'app.js', 'content.js', 'passions_avancees.js', 'catalog.js', 'overrides.js',
  'data/etablissements.js', 'data/metiers_onisep.js', 'logo.png', 'favicon.png', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];
// La carte vient d'un autre site : on essaie de la garder, sans bloquer si ça échoue.
const CDN = ['https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'];
const RUNTIME = 'orik-runtime';
const MAX_TILES = 300;

const soon = (ms) => new Promise((ok) => setTimeout(ok, ms));
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(SHELL);
    await Promise.all(CDN.map((u) => Promise.race([c.add(u), soon(8000)]).catch(() => {})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION && k !== RUNTIME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

async function trim(cache) {
  const ks = await cache.keys();
  for (let i = 0; i < ks.length - MAX_TILES; i++) await cache.delete(ks[i]);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  if (same || url.hostname === 'unpkg.com') {
    // Réseau d'abord pour avoir la dernière version, cache si hors ligne.
    e.respondWith(fetch(req).then((r) => {
      if (r.ok) { const cp = r.clone(); caches.open(VERSION).then((c) => c.put(req, cp)); }
      return r;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) || url.hostname === 'server.arcgisonline.com') {
    // Polices et morceaux de carte : cache d'abord, mis à jour en fond.
    e.respondWith(caches.open(RUNTIME).then(async (c) => {
      const hit = await c.match(req);
      const net = fetch(req).then((r) => { if (r.ok || r.type === 'opaque') { c.put(req, r.clone()); trim(c); } return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
