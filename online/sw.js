const CACHE = 'lucas-online-shell-v1';
const base = new URL('./', self.location.href);
const shell = new URL('index.html', base).href;
const manifest = new URL('manifest.webmanifest', base).href;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([shell,manifest])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if(e.request.method !== 'GET' || u.origin !== base.origin) return;
  if(e.request.mode === 'navigate' && (u.pathname === base.pathname || u.pathname === new URL(shell).pathname)){
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try { const r = await fetch(e.request); if(r.ok) { await c.put(shell,r.clone()); return r; } }
      catch(_) {}
      return (await c.match(shell)) || Response.error();
    })());
  }
});
// El juego se sirve desde Playgama y necesita conexión. No se almacenan sus archivos ni partidas aquí.
