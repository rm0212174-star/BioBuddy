const CACHE_NAME = 'biobuddy-cache-v18';
const LEGACY_CACHE = 'biobuddy-cache-v18';
const urlsToCache = [
  '/',
  '/index.html',
  '/study-material',
  '/about',
  '/about.html',
  '/library',
  '/library/index.html',
  '/library.html',
  '/library/pcr',
  '/library/pcr.html',
  '/library/dna-replication',
  '/library/dna-replication.html',
  '/library/glycolysis',
  '/library/glycolysis.html',
  '/library/sds-page',
  '/library/sds-page.html',
  '/library/crispr-cas9',
  '/library/crispr-cas9.html',
  '/library/ncbi-blast',
  '/library/ncbi-blast.html',
  '/library/western-blot',
  '/library/western-blot.html',
  '/library/restriction-digestion',
  '/library/restriction-digestion.html',
  '/library/enzyme-kinetics',
  '/library/enzyme-kinetics.html',
  '/library/sanger-sequencing',
  '/library/sanger-sequencing.html',
  '/library/rt-qpcr',
  '/library/rt-qpcr.html',
  '/library/sequence-alignment',
  '/library/sequence-alignment.html',
  '/resources',
  '/resources.html',
  '/contact',
  '/contact.html',
  '/privacy',
  '/privacy.html',
  '/terms',
  '/terms.html',
  '/css/style.css',
  '/css/study-material.css',
  '/js/study-material/curriculum-data.js',
  '/js/study-material/chapters-content.js',
  '/js/study-material/study-material-engine.js',
  '/js/app.js',
  '/js/admin-dashboard.js',
  '/js/icons.js',
  '/js/lucide.min.js',
  '/js/ai-assistant.js',
  '/manifest.json',
  '/favicon.ico',
  '/assets/icons/biobuddy-icon-192.png',
  '/assets/icons/biobuddy-icon-512.png',
  '/assets/icons/biobuddy-maskable-192.png',
  '/assets/icons/biobuddy-maskable-512.png',
  '/assets/icons/biobuddy-logo.png',
  '/assets/icons/biobuddy-wordmark.svg',
  '/assets/icons/apple-touch-icon.png'
];

// Helper: detect if a response is Render's free tier cold-start interstitial page
function isRenderStartupContent(text) {
  if (!text || typeof text !== 'string') return false;
  const lower = text.toLowerCase();
  return (
    lower.includes('welcome to render') ||
    lower.includes('allocating compute') ||
    lower.includes('your app is almost live') ||
    lower.includes('service waking up') ||
    lower.includes('service making up')
  );
}

// Helper: verify that HTML belongs to the authentic BioBuddy application
function isAuthenticBioBuddyHtml(text) {
  if (!text || typeof text !== 'string') return false;
  if (isRenderStartupContent(text)) return false;
  return (
    text.includes('BioBuddy') ||
    text.includes('appOpeningScreen') ||
    text.includes('welcome-hero')
  );
}

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      for (const url of urlsToCache) {
        try {
          const response = await fetch(url, { cache: 'no-cache' });
          if (response && response.status === 200) {
            // For HTML assets, ensure we never cache Render's cold-start interstitial
            if (url === '/' || url === '/index.html' || url.endsWith('.html')) {
              const text = await response.clone().text();
              if (isAuthenticBioBuddyHtml(text)) {
                await cache.put(url, response);
              }
            } else {
              await cache.put(url, response);
            }
          }
        } catch (_) {
          // Pre-caching error should not block install
        }
      }
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      // Purge all legacy and mismatched caches immediately
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    }).then(async () => {
      // Deep-clean current cache of any corrupted HTML containing Render startup text
      try {
        const cache = await caches.open(CACHE_NAME);
        const keys = await cache.keys();
        for (const req of keys) {
          const resp = await cache.match(req);
          if (resp) {
            const cType = resp.headers.get('content-type') || '';
            if (cType.includes('text/html')) {
              const text = await resp.text();
              if (isRenderStartupContent(text) || !isAuthenticBioBuddyHtml(text)) {
                await cache.delete(req);
              }
            }
          }
        }
      } catch (_) {}
      // Evict any historical stale cache for standalone multi-page routes
      try {
        const cache = await caches.open(CACHE_NAME);
        await Promise.all([
          cache.delete('/resources'),
          cache.delete('/resources.html'),
          cache.delete('/library'),
          cache.delete('/library/index.html'),
          cache.delete('/library.html'),
          cache.delete('/about'),
          cache.delete('/about.html'),
          cache.delete('/contact'),
          cache.delete('/contact.html'),
          cache.delete('/css/style.css'),
          cache.delete('/css/theme.css'),
          cache.delete('/css/study-material.css'),
          cache.delete('/js/theme-engine.js')
        ]);
      } catch (_) {}
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', event => {
  // Only intercept GET requests
  if (event.request.method !== 'GET') return;
  // Never intercept API calls, dynamic AI prompts, or scholarly searches
  if (event.request.url.includes('/api/')) return;
  // Never intercept or cache third-party auth, Google Identity Services, or Supabase traffic
  if (event.request.url.includes('accounts.google.com') || event.request.url.includes('supabase.co')) return;
  // Never intercept or cache authentication scripts, core app logic, scientific workspace tools, AI assistant, scientific renderer, or admin dashboard to guarantee real-time updates and prevent stale logic
  if (event.request.url.includes('auth-supabase.js') || event.request.url.includes('admin-dashboard.js') || event.request.url.includes('app.js') || event.request.url.includes('exam-prep.js') || event.request.url.includes('arcade-engine.js') || event.request.url.includes('sequence-lab.js') || event.request.url.includes('graph-studio.js') || event.request.url.includes('bio-excel.js') || event.request.url.includes('ai-assistant.js') || event.request.url.includes('scientific-renderer.js') || event.request.url.includes('/css/') || event.request.url.includes('theme-engine.js')) return;
  // Never intercept sitemaps, robots.txt, ads.txt, XML documents, Contact Us page, or uploaded avatars
  if (
    event.request.url.includes('/sitemap.xml') ||
    event.request.url.includes('/robots.txt') ||
    event.request.url.includes('/ads.txt') ||
    event.request.url.endsWith('.xml') ||
    event.request.url.includes('/contact') ||
    event.request.url.includes('/about') ||
    event.request.url.includes('/library') ||
    event.request.url.includes('/resources') ||
    event.request.url.includes('/privacy') ||
    event.request.url.includes('/terms') ||
    event.request.url.includes('/assets/avatars/')
  ) return;

  // Fast Navigation with Cold-Start Timeout Fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const getCleanCachedHtml = async () => {
          // 1. Try matching the exact requested URL first (e.g. /about, /library, /resources)
          let cached = await caches.match(event.request);
          if (!cached) {
            try {
              const reqUrl = new URL(event.request.url);
              const path = reqUrl.pathname.replace(/\/$/, '') || '/';
              if (path === '/' || path === '/index.html') {
                cached = (await caches.match('/index.html')) || (await caches.match('/'));
              } else if (path === '/about') {
                cached = (await caches.match('/about')) || (await caches.match('/about.html'));
              } else if (path === '/library') {
                cached = (await caches.match('/library')) || (await caches.match('/library/index.html'));
              } else if (path === '/resources') {
                cached = (await caches.match('/resources')) || (await caches.match('/resources.html'));
              } else if (path === '/study-material' || path.startsWith('/study-material/')) {
                cached = (await caches.match('/index.html')) || (await caches.match('/'));
              } else if (path === '/contact') {
                cached = (await caches.match('/contact')) || (await caches.match('/contact.html'));
              } else if (path.startsWith('/library/')) {
                cached = (await caches.match(path)) || (await caches.match(`${path}.html`));
              }
            } catch (_) {}
          }
          if (cached) {
            const cachedText = await cached.clone().text();
            if (isAuthenticBioBuddyHtml(cachedText)) {
              return cached;
            }
          }
          // Only fallback to /index.html if the requested route is the root SPA!
          try {
            const reqUrl = new URL(event.request.url);
            const path = reqUrl.pathname.replace(/\/$/, '') || '/';
            if (path === '/' || path === '/index.html') {
              const fallbackIndex = await caches.match('/index.html');
              if (fallbackIndex) {
                const text = await fallbackIndex.clone().text();
                if (isAuthenticBioBuddyHtml(text)) return fallbackIndex;
              }
            }
          } catch (_) {}
          return null;
        };

        try {
          // If network doesn't respond within 1500ms (Render cold start / cellular latency),
          // check for authentic cached index.html and serve it immediately!
          const networkPromise = fetch(event.request);
          const timeoutPromise = new Promise(resolve => setTimeout(resolve, 1500));

          const raceResult = await Promise.race([
            networkPromise.then(res => ({ type: 'network', res })),
            timeoutPromise.then(async () => ({ type: 'timeout', cached: await getCleanCachedHtml() }))
          ]);

          if (raceResult.type === 'timeout' && raceResult.cached) {
            console.warn('[SW] Render cold start / slow network detected (>1500ms). Serving instant authentic cached UI...');
            // Background update once network awakens
            networkPromise.then(async (netRes) => {
              if (netRes && netRes.status === 200) {
                const text = await netRes.clone().text();
                if (isAuthenticBioBuddyHtml(text) && !isRenderStartupContent(text)) {
                  const cache = await caches.open(CACHE_NAME);
                  await cache.put(event.request, netRes.clone());
                  try {
                    const reqUrl = new URL(event.request.url);
                    if (reqUrl.pathname === '/' || reqUrl.pathname === '/index.html') {
                      await cache.put('/index.html', netRes.clone());
                    }
                  } catch (_) {}
                }
              }
            }).catch(() => {});
            return raceResult.cached;
          }

          const networkResponse = raceResult.type === 'network' ? raceResult.res : await networkPromise;
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            const text = await copy.text();

            // Intercept Render's spin-up screen if served while sleeping
            if (isRenderStartupContent(text)) {
              console.warn('[SW] Render spin-up page intercepted from network. Serving clean BioBuddy fallback...');
              const cleanCached = await getCleanCachedHtml();
              if (cleanCached) return cleanCached;
              return networkResponse;
            }

            // Only cache verified BioBuddy HTML
            if (isAuthenticBioBuddyHtml(text)) {
              const cache = await caches.open(CACHE_NAME);
              await cache.put(event.request, networkResponse.clone());
              try {
                const reqUrl = new URL(event.request.url);
                if (reqUrl.pathname === '/' || reqUrl.pathname === '/index.html') {
                  await cache.put('/index.html', networkResponse.clone());
                }
              } catch (_) {}
            }

            return networkResponse;
          }

          const fallbackCached = await getCleanCachedHtml();
          if (fallbackCached) return fallbackCached;
          return networkResponse;
        } catch (err) {
          // Network failure / offline: serve cached index.html
          const cached = await getCleanCachedHtml();
          if (cached) return cached;
          throw err;
        }
      })()
    );
    return;
  }

  // Stale-While-Revalidate for static assets
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        fetch(event.request)
          .then(async networkResponse => {
            if (networkResponse && networkResponse.status === 200) {
              const cache = await caches.open(CACHE_NAME);
              await cache.put(event.request, networkResponse.clone());
            }
          })
          .catch(() => {});
        return cachedResponse;
      }
      return fetch(event.request).then(async networkResponse => {
        if (networkResponse && networkResponse.status === 200) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(event.request, networkResponse.clone());
        }
        return networkResponse;
      });
    })
  );
});
