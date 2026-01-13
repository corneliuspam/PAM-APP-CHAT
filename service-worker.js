self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('pam-cache').then(cache => cache.addAll([
      '/',
      '/index.html',
      '/dashboard.html',
      '/style.css',
      '/firebase.js',
      '/auth.js',
      '/chat.js'
    ]))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});