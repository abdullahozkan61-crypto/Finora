const CACHE='taksit-takibim-github-v77-gold1';
const ASSETS=['./','./index.html','./v72.js?v=77','./v72.css?v=77','./manifest.webmanifest','./finora-v36.webmanifest','./finora-v36-180.png','./finora-v36-192.png','./finora-v36-512.png','./apple-touch-icon.png','./favicon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('taksit-takibim-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;if(u.pathname.endsWith('/version.json'))return;e.respondWith((async()=>{const c=await caches.open(CACHE);if(e.request.mode==='navigate')return fetch(e.request,{cache:'no-store'}).catch(()=>c.match('./index.html'));return (await c.match(e.request))||fetch(e.request)})())});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
