// Сторінка завжди береться з мережі, а без інтернету відкривається остання збережена копія.
const CACHE = 'slivtse', FONTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'icon.svg', 'manifest.webmanifest']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const { request: r } = e, own = r.url.startsWith(self.location.origin + '/');
  if (r.method !== 'GET' || !own && !FONTS.test(r.url) || own && new URL(r.url).pathname.startsWith('/api/')) return;
  const saved = () => caches.match(r, { ignoreSearch: own }).then(c => c || Response.error());
  const fresh = () => fetch(r).then(res => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy))); } return res; });
  // файли шрифтів не змінюються, тож їх беремо одразу зі сховища
  e.respondWith(own || r.url.includes('googleapis') ? fresh().catch(saved) : caches.match(r).then(c => c || fresh()));
});
