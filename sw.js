const version="2027-01-01-liquid9",assets=["index.html","app.js","ui.css","app.webmanifest","icon192.png","icon512.png"];
const urlFor=name=>new URL(name,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets.map(urlFor))).then(()=>self.skipWaiting())));
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==location.origin||req.headers.has('range'))return;
 const name=u.pathname===new URL(self.registration.scope).pathname?'index.html':assets.find(f=>new URL(urlFor(f)).pathname===u.pathname);
 if(!name)return;
 if(name==='index.html'){e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(version).then(c=>c.put(urlFor(name),cp));return r;}).catch(()=>caches.match(urlFor(name))));return;}
 e.respondWith(caches.open(version).then(async c=>await c.match(urlFor(name))||fetch(req)));
});
