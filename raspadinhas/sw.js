// Funciona sem rede. Mudar VERSAO quando se publica uma versão nova. Só apaga caches com o seu prefixo (nr-).
const PREFIXO = "nr-", VERSAO = PREFIXO + "v1";
const FICHEIROS = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./apple-touch-icon.png", "./icon-512.png", "./icon-maskable-512.png", "./jogos.json"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSAO).then(c => c.addAll(FICHEIROS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// rede primeiro (dados atualizados), cópia guardada sem rede
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const rede = fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSAO).then(ca => ca.put(e.request, c)); return r; });
  e.respondWith(rede.catch(() => caches.match(e.request, { ignoreSearch: true })));
});
