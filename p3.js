/* ================= FASE 3: PWA ================= */
let instEv=null;
const standalone=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;if(ui.tab==='more')render()});
addEventListener('appinstalled',()=>{instEv=null;toast('¡EMP instalada!');if(ui.tab==='more')render()});
function installCard(){if(standalone())return'';return'<button class="menu" data-a="inst"><span>📲</span><span>Instalar EMP en tu celular<small>Ábrela como app y úsala sin internet</small></span></button>'}
A.inst=async()=>{if(instEv){const ev=instEv;instEv=null;try{ev.prompt();await ev.userChoice}catch(e){}render();return}
 sheet('<h3>Instalar EMP</h3><div class="card"><b>Android (Chrome)</b><div class="muted">Menú ⋮ → “Instalar aplicación” o “Agregar a la pantalla principal”.</div></div><div class="card"><b>iPhone (Safari)</b><div class="muted">Botón Compartir → “Agregar al inicio”.</div></div><p class="muted">Después ábrela desde su ícono: funciona sin internet y tus datos se quedan en tu celular.</p><button class="btn ghost" data-a="sclose">Cerrar</button>')};
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){try{const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)toast('EMP se actualizó',{label:'Recargar',fn:()=>location.reload()})})}catch(e){}}
