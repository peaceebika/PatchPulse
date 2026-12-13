
const key='patchpulse-1797192294505'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["./","./index.html","./assets/dm-sans-latin-ext-wght-normal-BOFOeGcA.woff2","./assets/dm-sans-latin-wght-normal-Xz1IZZA0.woff2","./assets/index-BtRjSJAd.js","./assets/index-o4ZHSzkz.css"])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('patchpulse-')&&k!==key).map(k=>caches.delete(k)))))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(key).then(async c=>await c.match(e.request)||fetch(e.request)))}
