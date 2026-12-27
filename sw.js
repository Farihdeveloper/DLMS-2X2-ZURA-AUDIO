// Scope-specific cache; use reload requests during install to avoid stale HTTP cache.
const prefix='zura-dlms-'+self.registration.scope+'-';
const CACHE=prefix+'v6.0-stability-precision-v600';
const FILES=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const NAV_TIMEOUT=4500,scope=new URL(self.registration.scope);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(new URL(f,scope).href,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function appNavigation(r){
 const controller=new AbortController();let timer;
 try{
  const res=await Promise.race([fetch(r,{signal:controller.signal}),new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(Error('navigation timeout'));},NAV_TIMEOUT);})]);
  if(res.ok)return res;throw Error('navigation failed');
 }catch(e){const cached=await caches.open(CACHE).then(c=>c.match('./index.html'));if(cached)return cached;throw e;}
 finally{clearTimeout(timer);}
}
self.addEventListener('fetch',event=>{
 const r=event.request,url=new URL(r.url);
 if(r.method!=='GET'||url.origin!==self.location.origin||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){
  // Do not hijack unrelated navigation under the same hosting path.
  if(url.pathname===scope.pathname||url.pathname===new URL('./index.html',scope).pathname)event.respondWith(appNavigation(r));
  return;
 }
 if(FILES.some(f=>new URL(f,scope).href===r.url))event.respondWith(caches.open(CACHE).then(c=>c.match(r).then(cached=>cached||fetch(r))));
});
