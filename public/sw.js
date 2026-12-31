// Сторінка завжди береться з мережі, а без інтернету відкривається остання збережена копія.
const CACHE = 'slivtse';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'icon.svg', 'manifest.webmanifest']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const { request: r } = e;
  if (r.method !== 'GET' || !r.url.startsWith(self.location.origin + '/') || new URL(r.url).pathname.match(/^\/(api|v)\//)) return;
  const saved = () => caches.match(r, { ignoreSearch: true }).then(c => c || Response.error());
  e.respondWith(fetch(r).then(res => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy))); } return res; }).catch(saved));
});
