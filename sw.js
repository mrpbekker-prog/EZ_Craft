var CACHE='albion-calc-v5';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(ks){
  return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
 }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
 var req=e.request;
 if(req.url.indexOf(self.location.origin)!==0)return;
 if(req.mode==='navigate'){
  e.respondWith(fetch(req).then(function(r){
   return caches.open(CACHE).then(function(c){c.put(req,r.clone());return r.clone();});
  }).catch(function(){
   return caches.match(req).then(function(r){return r||caches.match('./');});
  }));
 }
});
