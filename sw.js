/* Mi Música — service worker.
   Estrategia "red primero": con internet siempre carga la versión publicada
   (así ningún teléfono se queda con una versión vieja); sin internet usa la
   última copia guardada del armazón.

   ⚠️ IMPORTANTE: este service worker NUNCA toca IndexedDB. La música vive ahí.
   Borrar estas cachés no borra ni una canción.                                 */

const VERSION = '2.36';
const CACHE = 'mimusica-' + VERSION;

const ARMAZON = [
  './', './index.html', './manifest.json',
  './elibel.html', './emmanuel.html', './limpiar.html', './manifest-elibel.json', './emiliano.html', './alejandro.html', './manifest-emiliano.json', './manifest-alejandro.json',
  './icon-180.png', './icon-192.png', './icon-512.png',
  './logo.png'
  // v2.33: las 6 pantallas de arranque (6 MB) ya no se guardan: solo las pide iOS al añadir el icono.
];

// Solo cacheamos lo nuestro y las fuentes. Nunca los streams de radio
// (son infinitos: llenarían el disco) ni YouTube.
const HOSTS_OK = [
  self.location.origin,
  'https://fonts.googleapis.com',
  'https://fonts.gstatic.com'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ARMAZON)).catch(() => {})
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(Promise.all([
    caches.keys().then(ks => Promise.all(
      ks.filter(k => k !== CACHE && k.startsWith('mimusica-')).map(k => caches.delete(k))
    )),
    self.clients.claim()
  ]));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (HOSTS_OK.indexOf(url.origin) === -1) return;   // radio y YouTube: directos a la red

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      // cache:'no-cache' → el navegador pregunta al servidor si hay versión nueva,
      // así nunca se mezclan archivos viejos con nuevos.
      const red = fetch(req, url.origin === self.location.origin ? { cache: 'no-cache' } : {})
        .then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; });

      // Si la red tarda más de 6 s y hay copia, tiramos de copia.
      const lento = new Promise((_, rej) => setTimeout(() => rej(new Error('lento')), 6000));
      return await Promise.race([red, lento])
        .catch(async () => (await cache.match(req, { ignoreSearch: true })) || red);
    } catch (_) {
      const copia = await cache.match(req, { ignoreSearch: true });
      if (copia) return copia;
      if (req.mode === 'navigate') {
        const shell = await cache.match('./index.html');
        if (shell) return shell;
      }
      return Response.error();
    }
  })());
});

/* Guardián nº 8 — auto-desinfección.
   Si la app detecta que arrancó mal dos veces seguidas, nos manda LIMPIAR.
   Tiramos las cachés del armazón y nos desregistramos; la app recarga una vez.
   La música (IndexedDB) no se toca.                                            */
self.addEventListener('message', e => {
  const dato = e.data || {};
  if (dato.tipo === 'LIMPIAR') {
    e.waitUntil((async () => {
      const ks = await caches.keys();
      await Promise.all(ks.filter(k => k.startsWith('mimusica-')).map(k => caches.delete(k)));
      await self.registration.unregister();
      const cs = await self.clients.matchAll({ type: 'window' });
      cs.forEach(c => c.postMessage({ tipo: 'LIMPIO' }));
    })());
  }
  if (dato.tipo === 'VERSION') {
    e.source && e.source.postMessage({ tipo: 'VERSION', version: VERSION });
  }
});

/* Avisos de canciones nuevas (v2.34). Los manda el PC de casa: Proyectos\Personal\MiCasa\musica.py */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (_) { d = { titulo: 'Mi Música', texto: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.titulo || 'Mi Música', {
    body: d.texto || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || undefined, data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil((async () => {
    // Si la app está abierta NO se recarga (cortaría la música): se le manda qué tiene que enseñar.
    const ws = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const w = ws.find(c => c.url.startsWith(self.registration.scope));
    if (w) { w.postMessage({ tipo: 'ABRIR', url }); if (w.focus) { try { await w.focus(); } catch (_) {} } return; }
    // Algunos iPhone abren la app sin la dirección: se deja apuntada y la app la lee al arrancar.
    const c = await caches.open('mm-aviso');
    await c.put('./aviso-abrir', new Response(JSON.stringify({ url, t: Date.now() })));
    return self.clients.openWindow(url);
  })());
});
