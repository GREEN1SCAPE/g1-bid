const C='g1bid-v1',F=['./','app.bin','icon-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(e.request,{cache:'no-store',signal:AbortSignal.timeout(5000)});if(r.ok)c.put(e.request,r.clone());return r}catch(_){return(await c.match(e.request,{ignoreSearch:true}))||(await c.match('./'))}})())});
