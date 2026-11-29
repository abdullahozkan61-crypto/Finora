const CACHE='taksit-takibim-github-v68-gold1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./v68.js','./v68.css','./manifest.webmanifest','./finora-v36.webmanifest','./finora-v36-180.png','./finora-v36-192.png','./finora-v36-512.png','./apple-touch-icon.png','./favicon.png','./icon-180.png','./icon-192.png','./icon-512.png','./takip-iphone-20261122.png'])))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('taksit-takibim-')&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||(e.request.mode==='navigate'?caches.open(CACHE).then(c=>c.match('./index.html')):Response.error()))))});

self.addEventListener("message",e=>{if(e.data==="SKIP_WAITING")self.skipWaiting()});
