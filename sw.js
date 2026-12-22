// Tatame na web: guarda o app no navegador para abrir na hora e funcionar sem internet.
// Os dados (Supabase) não passam por aqui: o próprio app guarda a cópia dele.
const V = new URL(self.location).searchParams.get('v') || '1';
const CACHE = 'tatame-' + V;
const BASE = ['./app.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // página: sempre tenta a versão nova; sem internet, abre a guardada
  if (req.mode === 'navigate') {
    // só o app (app.html) fica guardado; a página inicial e a de convidados abrem da internet
    const ehApp = /\/app\.html$/.test(url.pathname);
    e.respondWith(fetch(req).then(r => {
      if (ehApp && r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put('./app.html', copia)); }
      return r;
    }).catch(() => caches.match('./app.html')));
    return;
  }
  // arquivos do app (nomes com hash), ícones e modelos de rosto: guardados na primeira vez
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok && /\/(assets|modelos|icons)\//.test(url.pathname)) {
      const copia = r.clone();
      caches.open(CACHE).then(c => c.put(req, copia));
    }
    return r;
  })));
});
