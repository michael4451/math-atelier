/* Online: serve the newest files and refresh the saved copy. Offline or slow: serve the saved copy. */
const CACHE = 'math-atelier-v2';
const FILES = ['./', 'index.html', 'css/style.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  ...['tex', 'core', 'groups', 'labs-discrete', 'labs-graphs', 'labs-algebra', 'labs-fourier', 'labs-series', 'lessons-foundations', 'lessons-graphs', 'lessons-algebra', 'lessons-fourier', 'lessons-gf', 'lessons-zeta', 'app'].map(f => `js/${f}.js`)];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
// Other apps on the same github.io address share this storage, so only remove our own old caches.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('math-atelier-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), saved = await cache.match(e.request, {ignoreSearch: true});
    const fresh = fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    if (!saved) return fresh;
    fresh.catch(() => {});
    return Promise.race([fresh.then(r => r.ok ? r : saved, () => saved), new Promise(r => setTimeout(r, 2500, saved))]);
  })());
});
