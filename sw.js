// GolfIQ Service Worker
// Caches all app assets for full offline support on the golf course

const CACHE_NAME = 'golfiq-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  // Google Fonts — cache them so app works offline
  'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap',
];

// ===== INSTALL — cache all core assets =====
self.addEventListener('install', event => {
  console.log('[GolfIQ SW] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[GolfIQ SW] Caching app assets');
      // Cache same-origin assets reliably; try fonts best-effort
      return cache.addAll([
        '/',
        '/index.html',
        '/manifest.json',
        '/icons/icon-192.png',
        '/icons/icon-512.png',
      ]).then(() => {
        // Try to cache Google Fonts — non-fatal if offline during install
        return cache.add('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap')
          .catch(() => console.log('[GolfIQ SW] Fonts not cached (offline install)'));
      });
    }).then(() => self.skipWaiting())
  );
});

// ===== ACTIVATE — clean up old caches =====
self.addEventListener('activate', event => {
  console.log('[GolfIQ SW] Activating...');
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => {
            console.log('[GolfIQ SW] Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    }).then(() => self.clients.claim())
  );
});

// ===== FETCH — serve from cache, fall back to network =====
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // For navigation requests (HTML pages) — cache-first with network fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('/index.html').then(cached => {
        return cached || fetch(request).then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          return response;
        });
      }).catch(() => caches.match('/index.html'))
    );
    return;
  }

  // For Google Fonts and other cross-origin — network first, cache fallback
  if (url.origin !== self.location.origin) {
    event.respondWith(
      caches.match(request).then(cached => {
        const networkFetch = fetch(request).then(response => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          }
          return response;
        }).catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  // For all other same-origin assets — cache first, network fallback
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (!response.ok) return response;
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        return response;
      }).catch(() => {
        // If completely offline and nothing cached, return a simple offline message
        if (request.destination === 'document') {
          return caches.match('/index.html');
        }
      });
    })
  );
});

// ===== BACKGROUND SYNC — queue round saves if offline =====
self.addEventListener('sync', event => {
  if (event.tag === 'sync-rounds') {
    console.log('[GolfIQ SW] Background sync triggered');
    // Rounds are saved to localStorage so no extra sync needed
    // This is a hook for future cloud sync functionality
  }
});

// ===== PUSH NOTIFICATIONS (hook for future use) =====
self.addEventListener('push', event => {
  if (!event.data) return;
  const data = event.data.json();
  self.registration.showNotification(data.title || 'GolfIQ', {
    body: data.body || 'Time to log your round!',
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-96.png',
    tag: 'golfiq-notification',
  });
});
