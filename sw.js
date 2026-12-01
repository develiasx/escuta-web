// Service worker da versão web (iPhone/computador): abre sem internet e atualiza sozinho.
const CACHE = 'escuta-v4';
const BASE = ['./', './index.html', './manifest.webmanifest', './icone-192.png', './icone.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return; // Firebase e WhatsApp passam direto
  if (req.mode === 'navigate') {
    // páginas: tenta a rede (versão nova); sem internet, usa a cópia
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(req, c)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
    return;
  }
  // arquivos com hash no nome nunca mudam: cache primeiro
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    if (res.ok && (url.pathname.includes('/assets/') || /\.(png|svg|woff2?)$/.test(url.pathname))) { const c = res.clone(); caches.open(CACHE).then(k => k.put(req, c)); }
    return res;
  })));
});
