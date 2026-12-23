/* SHERCAN Kimya kapatıldı: uygulama Kimya Koçum'a taşındı (https://kimyakocum.com.tr/).
   Bu service worker eski önbelleği siler, kendini kaldırır ve açık pencereleri yönlendirir. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try { var k = await caches.keys(); await Promise.all(k.map(function (x) { return caches.delete(x); })); } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    try {
      var list = await self.clients.matchAll({ type: 'window' });
      list.forEach(function (c) { try { c.navigate('https://kimyakocum.com.tr/'); } catch (e) {} });
    } catch (e) {}
  })());
});
self.addEventListener('fetch', function (event) {
  if (event.request.mode === 'navigate') event.respondWith(Response.redirect('https://kimyakocum.com.tr/', 302));
});
