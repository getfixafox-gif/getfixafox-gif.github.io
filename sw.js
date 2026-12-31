const prefix='gambit-'+self.registration.scope+'-'
const name=prefix+'1798730845665'
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["./","./index.html","./assets/dist-Cy89JWsZ.js","./assets/index-B9d6poAB.js","./assets/index-BMeL95z-.css","./assets/worker-BSYo8Drt.js","./192.png","./512.png","./camp.png","./cloud.json","./faces.png","./icon.svg","./kaiser.png","./manifest.webmanifest","./qin.png","./rulers1.png","./rulers2.png","./rulers3.png","./winter.png"])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith(prefix)||(/^gambit-\d+$/.test(k)&&new URL(self.registration.scope).pathname==='/'))&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 if(req.url===self.registration.scope+'cloud.json')return
 if(req.mode==='navigate'){
 e.respondWith(fetch(req).catch(()=>caches.open(name).then(c=>c.match('./index.html'))))
 }else e.respondWith(caches.open(name).then(c=>c.match(req)).then(r=>r||fetch(req)))
})