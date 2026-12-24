// Primero internet; si no hay, abre la última copia guardada. Solo archivos propios.
const C="radar-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.add("./")));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("radar-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(/lugares-\w+\.json$/.test(u.pathname)){
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.pathname,k)))}return r}).catch(()=>caches.match(u.pathname)));return}
  if(e.request.mode!=="navigate")return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put("./",k)))}return r}).catch(()=>caches.match("./")));
});
