const SHELL='conif-shell-v1';
const FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","fonts/instrument-serif-latin-400-normal.woff2","fonts/instrument-serif-latin-400-italic.woff2","fonts/public-sans-latin-400-normal.woff2","fonts/public-sans-latin-400-italic.woff2","fonts/public-sans-latin-600-normal.woff2","fonts/public-sans-latin-800-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('conif-shell-')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error())))});
