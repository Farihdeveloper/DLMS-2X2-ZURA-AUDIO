// Scope-specific cache prevents one deployment deleting another app's data.
const prefix='zura-dlms-'+self.registration.scope+'-';
const CACHE=prefix+'v4.3.3-clean-metering-v433';
const FILES=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const r=event.request,url=new URL(r.url);
 if(r.method!=='GET'||url.origin!==self.location.origin||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){event.respondWith(fetch(r).then(res=>{if(res.ok)return res;throw Error('navigation failed');}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;}
 if(FILES.some(f=>new URL(f,self.registration.scope).href===r.url))event.respondWith(caches.open(CACHE).then(c=>c.match(r).then(cached=>cached||fetch(r))));
});
