const CACHE_NAME = 'laser-simulator-cache-v1';
const urlsToCache = [
  './', // Cache the root (index.html)
  './index.html',
  'https://cdn.tailwindcss.com', // Tailwind CSS CDN
  './icon-192.png', // Ikony
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});