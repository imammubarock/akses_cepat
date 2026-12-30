/**
 * Service Worker Ringan — Super-App Akses Cepat Desa Tegalsari v3.0.0
 * Strategi: Network-First untuk file shell agar selalu fresh, bypass total API Google Apps Script.
 */
const CACHE_NAME = 'aksescepat-tegalsari-v3.0.0';
const SHELL_ASSETS = [
  './',
  './index.html',
  './style.css?v=3.0.0',
  './config.js?v=3.0.0',
  './app.js?v=3.0.0',
  './manifest.json',
  './favicon.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(SHELL_ASSETS).catch(function () {});
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Jangan pernah cache panggilan eksternal / Google Apps Script
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then(function (res) {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, clone).catch(function () {});
          });
        }
        return res;
      })
      .catch(function () {
        return caches.match(req).then(function (cached) {
          return cached || caches.match('./index.html');
        });
      })
  );
});
