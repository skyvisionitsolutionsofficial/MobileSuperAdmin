self.addEventListener('install', () => {
  console.log('Service Worker installed');
});

self.addEventListener('activate', () => {
  console.log('Service Worker activated');
});

self.addEventListener('fetch', (event) => {
  // Minimal fetch event handler to satisfy PWA requirements
  // We're just passing requests to the network for now
  event.respondWith(fetch(event.request));
});
