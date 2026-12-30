const ADMIN_CACHE = 'aurora-admin-v1';
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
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
