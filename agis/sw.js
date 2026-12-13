/* AGIS 2027 — application admin : hors ligne de base + notifications */
const CACHE = 'agis-v3';
const SHELL = ['/agis/admin.html', '/agis/admin.webmanifest', '/agis/icons/agis-192.png', '/agis/icons/agis-badge-96.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('agis-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin || !u.pathname.startsWith('/agis/')) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('/agis/admin.html') : undefined))));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: 'AGIS 2027', body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'AGIS 2027', {
    body: d.body || 'Nouvelle réservation', tag: d.tag || 'agis', renotify: true,
    icon: '/agis/icons/agis-192.png', badge: '/agis/icons/agis-badge-96.png', vibrate: [120, 60, 120],
    data: { url: d.url || '/agis/admin.html' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/agis/admin.html';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) if (c.url.includes('/agis/admin')) { c.focus(); return c.navigate ? c.navigate(url).catch(() => {}) : null; }
    return self.clients.openWindow(url);
  }));
});
