/* PT62 Anatomy service worker: newest app when online, cached copy offline.
   When you change the plates or icons, bump CACHE (e.g. pt62-v2) so phones refresh them. */
const CACHE="pt62-v1";
const ASSETS=["./", "./index.html", "./manifest.webmanifest", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-192.png", "./icons/maskable-512.png", "./img/abdo-post.jpg", "./img/abdo.jpg", "./img/arm-ant.jpg", "./img/arm-post.jpg", "./img/b-cervical.jpg", "./img/b-femur.jpg", "./img/b-foot-groups.jpg", "./img/b-foot.jpg", "./img/b-forearm.jpg", "./img/b-hand.jpg", "./img/b-hipbone.jpg", "./img/b-humerus.jpg", "./img/b-pec.jpg", "./img/b-pelvis.jpg", "./img/b-scapula.jpg", "./img/b-skull-lat.jpg", "./img/b-skull-post.jpg", "./img/b-spine.jpg", "./img/b-thorax.jpg", "./img/b-tibfib.jpg", "./img/back-deep.jpg", "./img/back-sup.jpg", "./img/body-ant.jpg", "./img/body-post.jpg", "./img/diaphragm.jpg", "./img/forearm.jpg", "./img/hum-sup.jpg", "./img/leg-ant.jpg", "./img/leg-deep.jpg", "./img/leg-post.jpg", "./img/neck-lat.jpg", "./img/pec-ant.jpg", "./img/pec-post.jpg", "./img/pelvic-floor.jpg", "./img/shoulder-ant.jpg", "./img/shoulder-post.jpg", "./img/thigh-ant.jpg", "./img/thigh-deep.jpg", "./img/thigh-post.jpg", "./img/thorax.jpg"];
self.addEventListener("install",e=>{
 e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ASSETS.map(u=>c.add(u).catch(()=>null)))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
 const req=e.request;
 if(req.method!=="GET")return;
 if(new URL(req.url).origin!==self.location.origin)return;
 if(req.mode==="navigate"){
  e.respondWith(fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put("./index.html",copy));}return res;})
   .catch(()=>caches.match("./index.html").then(r=>r||caches.match("./"))));
  return;
 }
 e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return res;})));
});
