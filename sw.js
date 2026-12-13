const C='simple-fv4';self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./Fv4.html','./manifest.webmanifest'])));self.skipWaiting()});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
