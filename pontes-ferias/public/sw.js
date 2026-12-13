// Bora?: cache simples para abrir sem internet.
// Página: rede primeiro, cache se offline. Bibliotecas e fontes de CDN: cache primeiro, atualiza em segundo plano.
const C='bora-v5';
const CDN=/fonts\.googleapis\.com|fonts\.gstatic\.com/;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','d3.min.js','fb/firebase-app.js','fb/firebase-auth.js','fb/firebase-firestore.js','manifest.webmanifest','icon-192.png']).catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.pathname.startsWith('/tour/'))return; // protótipos do redesign: fora do cache do app
 if(r.mode==='navigate'||(u.origin===location.origin&&/\.(html|js|webmanifest|png|json)$|\/$/.test(u.pathname))){
  e.respondWith(fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache',credentials:'same-origin'}):r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'index.html':r,cp))}return res}).catch(()=>caches.match(r.mode==='navigate'?'index.html':r).then(x=>x||caches.match('index.html'))));return}
 if(CDN.test(u.href)){e.respondWith(caches.open(C).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);return hit||net})))}
});
