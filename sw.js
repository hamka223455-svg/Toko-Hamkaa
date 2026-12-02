self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(){});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  var url=(e.notification.data&&e.notification.data.url)||'./';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){
    for(var i=0;i<l.length;i++){if('focus' in l[i])return l[i].focus()}
    return self.clients.openWindow(url)
  }))
});
/* push dari server (Cloudflare Worker, terenkripsi). Kalau web sedang terbuka dan terlihat, banner di dalam web yang tampil. */
self.addEventListener('push',function(e){
  var d={};try{d=e.data.json()}catch(x){try{d={data:{title:'TokoCuanWebsite',body:e.data.text()}}}catch(y){}}
  var m=d.data||d,n=d.notification||{};
  var title=m.title||n.title||'TokoCuanWebsite',body=m.body||n.body||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){
    for(var i=0;i<l.length;i++){if(l[i].visibilityState==='visible')return}
    return self.registration.showNotification(title,{body:body,icon:'favicon-192.png',badge:'favicon-192.png',tag:m.tag||undefined,renotify:!!m.tag,vibrate:[140,70,140],data:{url:m.url||'./',cat:m.cat||''}})
  }))
});
