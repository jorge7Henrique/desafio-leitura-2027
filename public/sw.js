/* deixa o site abrir sem internet; com internet, usa sempre a versão nova */
const C='desafio-1',W=['./','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(W.map(u=>c.add(u).catch(()=>{})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const novo=async(r,k)=>{const x=await fetch(r);if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(k,y))}return x};
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin){const k=r.mode==='navigate'?'./':r;e.respondWith((async()=>{const g=await caches.match(k);if(!g)return novo(r,k);return Promise.race([novo(r,k).catch(()=>g),new Promise(o=>setTimeout(()=>o(g),4000))])})());return}
 if(/^(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname))e.respondWith(caches.match(r).then(g=>g||novo(r,r)))});
