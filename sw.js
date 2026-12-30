/* 语析 · LexiRead Offline Service Worker (Network-First for App Shell, Cache-First for OCR Assets) */
const CACHE_NAME = 'lexiread-v1.4.0';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './css/style.css',
  './js/namespace.js',
  './js/data/vocab-cet4.js',
  './js/data/vocab-cet6.js',
  './js/data/vocab-rare.js',
  './js/data/vocab-polysemy.js',
  './js/data/vocab-phrases.js',
  './js/data/sample-articles.js',
  './js/ocr-engine.js',
  './js/offline-engine.js',
  './js/ai-engine.js',
  './js/renderer.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never intercept live AI API requests
  if (
    url.hostname.includes('generativelanguage.googleapis.com') ||
    url.hostname.includes('openai.com') ||
    url.hostname.includes('deepseek.com') ||
    url.hostname.includes('dashscope.aliyuncs.com') ||
    url.hostname.includes('bigmodel.cn') ||
    url.pathname.includes('/v1beta/') ||
    url.pathname.includes('/chat/completions')
  ) {
    return;
  }

  const isSameOrigin = url.origin === self.location.origin;
  const isOcrAsset =
    url.hostname.includes('jsdelivr.net') ||
    url.hostname.includes('unpkg.com') ||
    url.pathname.includes('tesseract') ||
    url.pathname.endsWith('.traineddata.gz');

  // Network-First for same-origin app assets (prevents stale HTML/CSS mismatch after updates, falls back to cache offline)
  if (isSameOrigin) {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return resp;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Cache-First for heavy OCR scripts & traineddata language packs
  if (isOcrAsset) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return resp;
        });
      })
    );
  }
});
