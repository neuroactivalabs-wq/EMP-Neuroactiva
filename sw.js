/* EMP service worker: shell offline-first con actualización en segundo plano */
const V='emp-v24';
const SHELL=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
/* Cloudflare redirige /index.html -> /; una respuesta "redirected" no puede servirse a una navegación (ERR_FAILED) */
const clean=async res=>{if(!res||!res.redirected)return res;const b=await res.blob();return new Response(b,{status:200,statusText:'OK',headers:res.headers})};
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>fetch(u,{cache:'reload'}).then(clean).then(r=>r.ok&&c.put(u,r))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const nav=r.mode==='navigate',key=nav?'./':r;
 e.respondWith((async()=>{
  const hit=await caches.match(key,{ignoreSearch:true});
  const net=fetch(nav?'./':r).then(clean).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(key,cp))}return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return clean(hit)}
  return (await net)||(await caches.match('./'))||Response.error()})())});
