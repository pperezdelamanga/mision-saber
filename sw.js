// Misión Saber · service worker
// La app se guarda para funcionar sin conexión. Los paquetes de temas se piden
// primero a la red (para ver los temas nuevos) y, si no hay conexión, se usan los guardados.
// Rutas relativas: funciona igual en la raíz o en /mision-saber/ de GitHub Pages.
const VERSION = 'mision-saber-v2';
const BASICOS = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASICOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const esPaquete = url.pathname.includes('/paquetes/') || url.pathname.endsWith('firebase-config.js');
  if (esPaquete || e.request.mode === 'navigate') {
    // red primero
    e.respondWith(fetch(e.request).then(r => {
      const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
  } else {
    // caché primero
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(rr => {
      const copia = rr.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return rr;
    })));
  }
});
