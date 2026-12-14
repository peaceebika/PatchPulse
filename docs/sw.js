
const prefix='patchpulse-'+self.registration.scope+'-'
const key=prefix+'1797202707250'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["./","./app.webmanifest","./index.html","./pulse-180.png","./pulse-192.png","./pulse-48.png","./pulse-512.png","./assets/dm-sans-latin-ext-wght-normal-BOFOeGcA.woff2","./assets/dm-sans-latin-wght-normal-Xz1IZZA0.woff2","./assets/index-9DBhO0_e.js","./assets/index-PO5y_AT8.css"])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith(prefix)&&k!==key)||k==='patchpulse-1797192294505').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 const c=await caches.open(key)
 if(r.mode==='navigate')return fetch(r).catch(()=>c.match('./index.html'))
 return (await c.match(r))||fetch(r)
 })())
}
