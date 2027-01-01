'use strict';

self.addEventListener('install', function(event) {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(names) {
      return Promise.all(names.map(function(name) {
        return caches.delete(name);
      }));
    }).catch(function() {
    }).then(function() {
      return self.clients.claim();
    }).catch(function() {
    }).then(function() {
      return self.registration.unregister();
    }).catch(function() {
    })
  );
});
