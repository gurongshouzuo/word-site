const version="2027-01-01-liquid8",assets=["index.html","app.js","ui.css","app.webmanifest","icon192.png","icon512.png"];
// Cache only the named public shell. Never intercept auth, API or user data.
const urlFor = name => new URL(name,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets.map(urlFor)))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('dx-')&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==location.origin||req.headers.has('range'))return;
 const name=u.pathname===new URL(self.registration.scope).pathname?'index.html':assets.find(f=>new URL(urlFor(f)).pathname===u.pathname);
 if(!name)return;
 e.respondWith(caches.open(version).then(async c=>await c.match(urlFor(name))||fetch(req)));
});
