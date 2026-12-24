const CACHE_NAME = 'kampus-quest-v15-offline';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.ico',
  './icon-192.png',
  './apple-touch-icon.png',
  './vendor/three.min.js',
  './vendor/fonts.css',
  './vendor/fonts/plus-jakarta-sans-500.woff2',
  './vendor/fonts/plus-jakarta-sans-600.woff2',
  './vendor/fonts/plus-jakarta-sans-700.woff2',
  './vendor/fonts/plus-jakarta-sans-800.woff2',
  './vendor/fonts/jetbrains-mono-500.woff2',
  './vendor/fonts/jetbrains-mono-700.woff2',
];

function isDevModuleRequest(url) {
  return (
    url.pathname.startsWith('/src/') ||
    url.pathname.startsWith('/@vite/') ||
    url.pathname.startsWith('/@id/') ||
    url.pathname.startsWith('/@fs/') ||
    url.pathname.startsWith('/node_modules/') ||
    url.search.includes('html-proxy')
  );
}

function isImmutableStaticAsset(url) {
  return (
    url.pathname.startsWith('/vendor/') ||
    /\.(woff2|png|ico|svg|jpg|jpeg|webp|webmanifest)$/i.test(url.pathname)
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {}),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))),
    ),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/ws')) return;
  // Jangan pernah menyimpan atau mengintersep modul Vite dev agar index.html & src/game/rules.ts selalu sinkron.
  if (isDevModuleRequest(url)) return;

  // Cache-first hanya untuk aset statis lokal (Three.js, font, ikon).
  if (isImmutableStaticAsset(url)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const netFetch = fetch(req)
          .then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
        return cached || netFetch;
      }),
    );
    return;
  }

  // Network-first untuk HTML dan skrip aplikasi agar tidak pernah terjadi mismatch versi.
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches
          .match(req)
          .then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') || caches.match('/index.html') : undefined)),
      ),
  );
});
