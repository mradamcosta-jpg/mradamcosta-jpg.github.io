// Keeps the line guide page working when the kitchen Wi-Fi drops.
// It tries the internet first and falls back to the last saved copy.
// Recipes and photos are not here; the page keeps those on the tablet itself.
const CACHE = 'line-guide-v1';
const PAGE = '/tools/line-guide.html';
const FILES = [PAGE, '/favicon.svg', '/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const isPage = /^\/tools\/line-guide(\.html)?$/.test(url.pathname);
  if (!isPage && !FILES.includes(url.pathname)) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(isPage ? PAGE : e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(isPage ? PAGE : e.request))
  );
});
