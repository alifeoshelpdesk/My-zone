const ADMIN_CACHE = 'aurora-admin-v2';
const ADMIN_ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(ADMIN_CACHE).then((c) =>
      Promise.all(ADMIN_ASSETS.map((u) => fetch(u, { cache: 'no-store' }).then((r) => r.ok ? c.put(u, r) : null).catch(() => null)))
    ).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== ADMIN_CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === self.location.origin && (e.request.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('/index.html'))) {
    e.respondWith(
      caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(ADMIN_CACHE).then((c) => c.put(e.request, clone)).catch(() => {});
        }
        return res;
      }))
    );
    return;
  }
});

self.addEventListener('push', (e) => {
  let payload = { title: 'Aurora Command Center Update', body: 'A new Admin Command Center update is ready.', url: './?sec=admin-updates' };
  try { if (e.data) payload = { ...payload, ...e.data.json() }; } catch (_) {}
  e.waitUntil(
    self.registration.showNotification(payload.title || 'Aurora Command Center', {
      body: payload.body || '',
      tag: 'aurora-admin-update',
      data: { url: payload.url || './?sec=admin-updates' }
    })
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || './?sec=admin-updates';
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const c of clients) {
        if ('focus' in c) { c.postMessage({ type: 'OPEN_ADMIN_UPDATES' }); return c.focus(); }
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
    })
  );
});
