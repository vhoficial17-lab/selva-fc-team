/* Guarda o app no celular. Abre com o que tem e baixa a versão nova por trás, e a tela troca sozinha. Dados do time nunca passam por aqui. */
const V = 'selva-d15349efe0', ARQ = ['./', './manifest.webmanifest', './icone-192.png', './icone-512.png', './icone-180.png']
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(ARQ.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith('selva-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return
  const chave = e.request.mode === 'navigate' ? './' : e.request, raiz = new URL('./', location.href).pathname
  if (e.request.mode === 'navigate' && u.pathname !== raiz && u.pathname !== raiz + 'index.html') return
  e.respondWith(caches.open(V).then(async (c) => { const g = await c.match(chave), rede = fetch(e.request.mode === 'navigate' ? './' : e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) void c.put(chave, r.clone()); return r }); if (g) { e.waitUntil(rede.catch(() => {})); return g } return rede }))
})
