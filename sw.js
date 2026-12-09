// Service worker (generated at build: VERSION and PRECACHE are filled in by vite.config.ts).
// - precache: app shell, 2048px day/night/terrain maps, sky.json (stars), moon texture, adhan, pages, icons
// - same-origin GET: cache-first (hashed assets), filled at runtime (e.g. the 4096px maps once loaded)
// - navigations: network-first, falling back to the cached index.html (query strings ignored)
// - cross-origin (Open-Meteo weather, NASA GIBS tiles): network only; the app degrades gracefully offline
// Requests for sibling version folders (v1/ ... v5/) under this scope are left alone.
const VERSION = 'e0072193fb';
const PRECACHE = ["./","./404.html","./about.html","./adhan/README.txt","./adhan/alarm.mp3","./adhan/albukhait.mp3","./adhan/binmajid.mp3","./adhan/default.mp3","./adhan.mp3","./apple-touch-icon.png","./assets/ReadexPro-B2LhA4rT.woff2","./assets/account-DBVnGd9K.js","./assets/dist-DwhOg3L3.js","./assets/embed-Dmsj4Abo.js","./assets/esm-BDc1uZJ2.js","./assets/esm-CN3Dbz38.js","./assets/esm-CVmZct95.js","./assets/esm-DNF95y2K.js","./assets/esm-Dly_Xstg.js","./assets/esm-nWsKxKhx.js","./assets/gl-CQ1VO_Pu.js","./assets/main-CS7zOOdj.js","./assets/main-D5x9fn_o.css","./assets/native-DybctLkk.js","./assets/tv-WLe09ycy.css","./assets/tv-eWYR4mjQ.js","./assets/upsell-CIkWhZrA.js","./assets/web-4yySx_uN.js","./assets/web-BPtCZdqS.js","./assets/web-BUBhwdvV.js","./assets/web-DBVFeMh7.js","./assets/web-DEMT-HO6.js","./assets/web-oHrrnt2n.js","./contact/index.html","./contact.html","./delete-account/index.html","./delete-account.html","./earth-ae.webp","./favicon-32.png","./favicon.ico","./fonts/ReadexPro-OFL.txt","./fonts/ReadexPro.woff2","./google0418eb4da7fc7068.html","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./moon.webp","./night-ae.webp","./pricing.html","./privacy.html","./refund.html","./robots.txt","./sitemap.xml","./sky.json","./store-badges/app-store-ar.svg","./store-badges/app-store-en.svg","./store-badges/google-play-ar.png","./store-badges/google-play-en.png","./terms/index.html","./terms.html","./terrain-ae.webp","./watchface-privacy.html"];
const CACHE = 'gclock-' + VERSION;
const SCOPE = new URL(self.registration.scope).pathname;
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('gclock-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(SCOPE)) return;
  const rel = url.pathname.slice(SCOPE.length);
  if (rel.includes('/') && !rel.startsWith('assets/') && !rel.startsWith('adhan/')) return; // version folders: not ours
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => { if (r.ok && (rel === '' || rel === 'index.html')) caches.open(CACHE).then((c) => c.put('./index.html', r.clone())); return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((r) => {
    if (r.ok && r.type === 'basic') { const cl = r.clone(); caches.open(CACHE).then((c) => c.put(req, cl)); }
    return r;
  })));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow((e.notification.data && e.notification.data.url) || './');
  }));
});
