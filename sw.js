// Offline cache for the fishing log. Bump VERSION when any file changes.
const VERSION = 'fishlog-v11';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  ...['bream', 'dusky-flathead', 'sand-whiting', 'tailor', 'mulloway', 'kingfish', 'squid', 'garfish', 'yellowtail', 'mullet'].map(f => `./fish/${f}.svg`)];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Weather API calls always go to the network.
  if (url.hostname.endsWith('open-meteo.com')) return;
  // Network first with a short timeout, so updates arrive as soon as there is signal;
  // fall back to the cached copy when offline.
  e.respondWith(caches.open(VERSION).then(async c => {
    const cached = () => c.match(e.request, {ignoreSearch: true});
    try {
      const r = await Promise.race([fetch(e.request), new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))]);
      if (r.ok || r.type === 'opaque') c.put(e.request, r.clone());
      return r;
    } catch (err) {
      return (await cached()) || Response.error();
    }
  }));
});
