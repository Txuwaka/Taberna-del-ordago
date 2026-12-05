'use strict';
const ROOT=new URL(self.registration.scope);
const PREFIX='taberna-web-'+ROOT.pathname+'-';
const CACHE=PREFIX+'16.6-r1';
const FILES=['index.html','index.js','index.pck','motor-carga.js','motor-1.bin','motor-2.bin','index.audio.worklet.js','index.audio.position.worklet.js','index.manifest.json','index.icon.png','index.apple-touch-icon.png','index.144x144.png','index.180x180.png','index.192x192.png','index.512x512.png','index.offline.html'];
const pathOf=name=>new URL(name,ROOT).href;
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(pathOf))));
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const u=new URL(event.request.url);
 if(u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 const name=u.pathname.slice(ROOT.pathname.length);
 if(event.request.mode==='navigate'&&(name===''||name==='index.html')){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   return await cache.match(pathOf('index.html'))||await fetch(event.request).catch(()=>cache.match(pathOf('index.offline.html')));
  })());
 }else if(FILES.includes(name)){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   return await cache.match(pathOf(name))||await fetch(event.request);
  })());
 }
});
