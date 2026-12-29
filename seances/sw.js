const V = "seances-2", BASE = ["./", "etirements-2.js", "exercices-2.js", "figures-2.js", "icone-haltere-180.png", "icone-haltere-512.png", "manifest.webmanifest", "polices/0.woff2", "polices/1.woff2", "polices/2.woff2", "polices/3.woff2", "sw.js"];
// Garde l'appli sur le téléphone pour s'en servir sans réseau.
self.addEventListener("install",e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(BASE.map(u => new Request(u,{cache:"reload"}))))); });
self.addEventListener("activate",e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith("seances-") && k !== V) await caches.delete(k); await clients.claim(); })()));
self.addEventListener("fetch",e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const page = e.request.mode === "navigate";
  e.respondWith((async () => {
    const c = await caches.open(V);
    if (page) try { const r = await fetch(e.request.url,{cache:"no-cache",signal:AbortSignal.timeout(5000)}); if (r.ok) { await c.put("./",r.clone()); return r; } } catch {}
    return await c.match(page ? "./" : e.request,{ignoreSearch:true}) || fetch(e.request);
  })());
});
