const CACHE_NAME = 'aurora-mission-control-v28';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((c) =>
      Promise.all(ASSETS.map((u) => fetch(u, { cache: 'no-store' }).then((r) => r.ok ? c.put(u, r) : null).catch(() => null)))
    ).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const isShell = url.origin === self.location.origin && (e.request.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('/index.html'));
  if (isShell) {
    // Consent-locked: serve cached app shell until user clicks Update Now & Refresh
    e.respondWith(
      caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)).catch(() => {});
        }
        return res;
      }))
    );
    return;
  }
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200 && e.request.url.startsWith(self.location.origin)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});

self.addEventListener('push', (e) => {
  let payload = { title: 'Aurora Life OS', body: 'You have a new update in Aurora.', url: './' };
  try {
    if (e.data) {
      const parsed = e.data.json();
      payload = { ...payload, ...parsed };
    }
  } catch (_) {
    try { if (e.data) payload.body = e.data.text(); } catch (__) {}
  }
  e.waitUntil(
    self.registration.showNotification(payload.title || 'Aurora Life OS', {
      body: payload.body || '',
      tag: payload.tag || 'aurora-push',
      data: { url: payload.url || './' }
    })
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const targetUrl = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const c of clients) {
        if ('focus' in c) return c.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
