const C='sys-v1'
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(C), html=await (await fetch('/index.html',{cache:'reload'})).text()
  const assets=[...html.matchAll(/(?:src|href)="(\/[^"]+)"/g)].map(m=>m[1])
  await c.addAll(['/','/index.html','/icons/icon-512.png',...assets]); self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>{
  const r=e.request
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
  if(r.mode==='navigate')e.respondWith(fetch(r).catch(()=>caches.match('/index.html')))
  else e.respondWith(caches.match(r,{ignoreVary:true}).then(h=>h||fetch(r)))
})
