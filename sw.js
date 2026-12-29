// Einkaufsliste: startet auch ohne Empfang im Markt. Immer erst die neueste Version, sonst die gespeicherte.
const C='einkauf-v2',FILES=['./','./cloud.js','./hintergrund.js','./firebase-config.js','./icon-wagen-180.png'],CDN=['https://www.gstatic.com/firebasejs/','https://fonts.googleapis.com/','https://fonts.gstatic.com/'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('einkauf-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const own=q.url.startsWith(self.location.origin),cdn=CDN.some(p=>q.url.startsWith(p));if(!own&&!cdn)return;
  const net=()=>fetch(q,own?{cache:'no-cache'}:undefined).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r});
  const hit=()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:own}));
  e.respondWith(cdn?hit().then(h=>h||net()):net().catch(()=>hit().then(h=>h||Response.error())))});
