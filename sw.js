var C='power-stones-v2',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(u){return new Request(u,{cache:'reload'});}));}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('power-stones-')===0&&x!==C;}).map(function(x){return caches.delete(x);}));}));self.clients.claim();});
/* newest from the internet if it answers within 4 seconds, otherwise the saved copy */
self.addEventListener('fetch',function(e){
  var q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin||/version\.json$/.test(u.pathname))return;
  var net=fetch(q,{cache:'no-cache'}).then(function(r){
    if(!r.ok)return r;var cp=r.clone();return caches.open(C).then(function(c){return c.put(q,cp);}).then(function(){return r;},function(){return r;});});
  var saved=function(){return caches.open(C).then(function(c){return c.match(q,{ignoreSearch:true}).then(function(m){return m||(q.mode==='navigate'?c.match('index.html'):undefined);});});};
  e.waitUntil(net.catch(function(){}));
  e.respondWith(new Promise(function(done){
    var t=setTimeout(function(){saved().then(function(m){if(m)done(m);});},4000);
    net.then(function(r){clearTimeout(t);done(r);},function(){clearTimeout(t);saved().then(function(m){done(m||Response.error());});});
  }));
});
