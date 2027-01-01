const version='echo-pocket-6k39-c4bdb952d523';
const files=['./','manifest.webmanifest','icon-192.png','icon-512.png'].map(f=>new URL(f,self.registration.scope).pathname);
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(version);
  await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith('echo-pocket-6k39-')&&name!==version)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin||!files.includes(url.pathname)||url.search)return;
  e.respondWith(caches.open(version).then(async cache=>await cache.match(e.request)||fetch(e.request)));
});
