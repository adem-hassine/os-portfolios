/* eslint-disable no-undef */

const CACHE_VERSION = 'v1.0.0';
const CACHE_NAME = `freelancer-portfolio-${CACHE_VERSION}`;
const APP_SHELL = ['/', '/index.html', '/offline', '/images/favicon.svg'];

const CACHEABLE_EXTENSIONS = ['.js', '.css', '.png', '.jpg', '.jpeg', '.webp', '.svg', '.woff', '.woff2', '.ttf', '.eot', '.mp3'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys =>
        Promise.all(
          keys.map(key => {
            if (key !== CACHE_NAME) {
              return caches.delete(key);
            }
            return undefined;
          }),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

const shouldCacheRequest = request => {
  if (request.method !== 'GET') return false;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return false;

  return CACHEABLE_EXTENSIONS.some(ext => url.pathname.endsWith(ext)) || request.mode === 'navigate';
};

self.addEventListener('fetch', event => {
  const { request } = event;

  if (!shouldCacheRequest(request)) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('/', responseClone));
          return response;
        })
        .catch(async () => {
          const cachedOffline = await caches.match('/offline');
          const cachedShell = await caches.match('/');
          return cachedOffline || cachedShell || caches.match('/index.html');
        }),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(request)
        .then(networkResponse => {
          if (!networkResponse || networkResponse.status !== 200) {
            return networkResponse;
          }

          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, responseClone));
          return networkResponse;
        })
        .catch(() => cachedResponse || Response.error());
    }),
  );
});
