const CACHE_NAME = 'shizukana-yoru-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './audio/01_intro.mp3',
  './audio/02_breath_inhale.mp3',
  './audio/03_breath_hold.mp3',
  './audio/04_breath_exhale.mp3',
  './audio/05_breath_free.mp3',
  './audio/06_body_feet.mp3',
  './audio/07_body_torso.mp3',
  './audio/08_body_shoulders.mp3',
  './audio/09_body_face.mp3',
  './audio/10_free_mid.mp3',
  './audio/11_end_sleep.mp3',
  './audio/12_end_awake.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      return cached || fetch(event.request);
    })
  );
});