const CACHE='fooddrop-mobile-v1-8-1';
const FILES=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('fooddrop-mobile-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;event.respondWith(fetch(req,{cache:'no-cache'}).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(req,res.clone())}return res}).catch(async()=>{const c=await caches.open(CACHE);return await c.match(req)||(req.mode==='navigate'?await c.match('./index.html'):undefined)||Response.error()}))});
