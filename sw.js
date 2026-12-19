// Simple offline shell. Caches core assets; network-first for everything
// so live Supabase data always comes through when online.
const CACHE = 'wlbc-bethel-v8';
const CORE = [
  'index.html','about.html','services.html','leadership.html','fellowships.html',
  'events.html','sermons.html','gallery.html','devotions.html','beliefs.html','give.html','contact.html',
  'assets/css/style.css','assets/js/layout.js','assets/js/db.js','assets/js/helpers.js',
  'assets/js/supabase.js','assets/js/home.js','assets/js/annual.js','assets/js/lightbox.js','assets/js/contacts-render.js','assets/js/map-render.js','assets/img/logo.png','assets/img/logo-sm.png','404.html'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // never cache Supabase API calls
  if (req.url.includes('supabase.co') || req.url.includes('supabase.in')) return;
  e.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html')))
  );
});
