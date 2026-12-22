// O Lumi saiu deste endereço: este service worker substitui o antigo, apaga as cópias dele e se remove.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (/^(lumi|escuta)-/.test(k)) await caches.delete(k);
  await self.registration.unregister();
})()));
