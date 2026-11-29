const CACHE='taksit-takibim-github-v70-gold1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./v70.js','./v70.css','./manifest.webmanifest','./finora-v36.webmanifest','./finora-v36-180.png','./finora-v36-192.png','./finora-v36-512.png','./apple-touch-icon.png','./favicon.png','./icon-180.png','./icon-192.png','./icon-512.png','./takip-iphone-20261122.png'])))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('taksit-takibim-')&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;e.respondWith((async()=>{const c=await caches.open(CACHE);if(e.request.mode==='navigate'&&u.pathname.startsWith(new URL(self.registration.scope).pathname))return (await c.match('./index.html'))||fetch(e.request);const hit=await c.match(e.request);return hit||fetch(e.request)})())});

self.addEventListener("message",e=>{if(e.data==="SKIP_WAITING")self.skipWaiting()});
