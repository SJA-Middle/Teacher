// 새 주소(middle.sjadream.co.kr/Teacher/)로 옮겼습니다. 예전에 저장해 둔 화면을 모두 지우고 새 주소로 보냅니다.
const TO = 'https://middle.sjadream.co.kr/Teacher/?from=gh';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch (x) {}
    try { await self.clients.claim(); } catch (x) {}
    try {
      const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      cs.forEach(c => { try { c.navigate(TO); } catch (x) {} });
    } catch (x) {}
    try { await self.registration.unregister(); } catch (x) {}
  })());
});
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(Response.redirect(TO, 302));
});
