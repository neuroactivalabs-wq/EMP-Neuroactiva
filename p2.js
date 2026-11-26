/* ================= FASE 2 ================= */
const SELLER={name:'Neuro Gestión Empresarial',phone:'50764387978'},TRIAL={sales:30},PRICE='$4.99 USD';
let DID=ls.get('emp_dev');if(!DID||DID.length!==8){DID=newDid();ls.set('emp_dev',DID)}
const dFmt=d=>d.slice(0,4)+'-'+d.slice(4);
const licOK=code=>licVerify(DID,code);
let LIC=false;
licVerify(DID,ls.get('emp_lic')).then(ok=>{if(ok){LIC=true;setTimeout(()=>{try{render();pill()}catch(e){}},300)}});
const licensed=()=>LIC;
function pill(){const el=$('#pill');if(!el)return;if(LIC)el.classList.add('hide');else{el.classList.remove('hide');el.textContent='Prueba '+(db.cfg.sold||0)+'/'+TRIAL.sales}}
function licCard(){if(LIC)return'<div class="card row"><span style="font-size:22px">✅</span><div><b>EMP activado</b><div class="muted">Licencia vitalicia en este dispositivo</div></div></div>';
 return'<button class="menu" style="border-color:var(--acc);background:var(--accs)" data-a="lic"><span>🔑</span><span>Activar EMP · '+PRICE+'<small>Prueba: '+(db.cfg.sold||0)+'/'+TRIAL.sales+' ventas · catálogo ilimitado</small></span></button>'}
Object.assign(A,{lic(){openLic()},licid(){copy(dFmt(DID))},
 async licgo(){const c=val('l_code');if(!(await licOK(c)))return toast('Código incorrecto. Debe ser el de este dispositivo y estar completo.');ls.set('emp_lic',nid(c));LIC=true;closeSheet(sheetEl('lic'));render();toast('¡EMP activado! Gracias por apoyarnos')}});

/* ---------- cobro libre y vuelto ---------- */
function openFree(){sheet('<h3>Cobro libre</h3><p class="muted" style="margin-top:-6px">Para mano de obra, encargos o algo que no está en tu catálogo.</p><span class="lb">Concepto</span><input id="fr_name" maxlength="60" placeholder="Ej. Mano de obra frenos"><span class="lb">Monto ('+esc(db.cfg.cur)+')</span><input id="fr_amt" inputmode="decimal" placeholder="0"><button class="btn pri" data-a="frgo">Agregar al pedido</button><button class="btn ghost" data-a="sclose">Cancelar</button>','free')}
const BILLS={USD:[5,10,20,50],COP:[10000,20000,50000,100000],MXN:[100,200,500,1000],PEN:[20,50,100,200]};
function cashHTML(){const tot=cartTotal(),d=ui.draft;const ch=(BILLS[db.cfg.cur]||BILLS.USD).filter(b=>b>=tot).slice(0,3);
 return'<div id="cw" class="'+(ui.pm==='cash'?'':'hide')+'"><span class="lb">El cliente paga con (opcional)</span><div class="row gap" style="flex-wrap:wrap;margin-bottom:8px"><button class="chip btnc" data-a="bill" data-v="'+tot+'">Exacto</button>'+ch.map(b=>'<button class="chip btnc" data-a="bill" data-v="'+b+'">'+money(b)+'</button>').join('')+'</div><input id="c_paid" inputmode="decimal" value="'+esc(d.c_paid||'')+'" placeholder="0"><div id="c_chg" style="font-size:22px;font-weight:800;padding:8px 0"></div></div>'}
function updChg(){const e=$('#c_chg');if(!e)return;const p=num(val('c_paid')),t=cartTotal();e.className='';e.textContent='';if(p>0){if(p>=t-0.004){e.textContent='Vuelto: '+money(r2(p-t));e.className='ok'}else{e.textContent='Faltan '+money(r2(t-p));e.className='bad'}}}
Object.assign(A,{free(){openFree()},
 frgo(){const a=num(val('fr_amt'));if(!(a>0))return toast('Pon un monto');const id='x'+uid();db.free[id]={id,name:val('fr_name').trim()||'Servicio',price:r2(a),type:'s',stock:0,desc:''};db.cart[id]=1;save();closeSheet(sheetEl('free'));refreshSell();openCart()},
 bill(b){$('#c_paid').value=b.dataset.v;updChg()}});

/* ---------- gastos ---------- */
Object.assign(A,{gnew(){sheet('<h3>Registrar gasto</h3><span class="lb">Concepto</span><input id="g_name" placeholder="Ej. Hielo, gas, transporte"><span class="lb">Monto ('+esc(db.cfg.cur)+')</span><input id="g_amt" inputmode="decimal"><button class="btn pri" data-a="gsave">Guardar</button><button class="btn ghost" data-a="sclose">Cancelar</button>','g')},
 gsave(){const a=num(val('g_amt'));if(!(a>0))return toast('Pon un monto');db.gastos.push({id:uid(),ts:Date.now(),concept:val('g_name').trim()||'Gasto',amt:r2(a)});save();closeSheet(sheetEl('g'));render()},
 gdel(b){db.gastos=db.gastos.filter(x=>x.id!==b.dataset.id);save();render()}});

/* ---------- semáforo financiero ---------- */
function health(){if(!db.products.length&&!db.fiados.length)return null;const P=db.products.filter(p=>p.type==='p');
 const pend=pendingTotal(),base=r2(db.closes.slice(0,14).reduce((a,c)=>a+c.sales,0)+cajaNow().sales),ratio=base>0?pend/base:0,old=db.fiados.filter(f=>!f.done&&Date.now()-f.ts>30*864e5).length,mx=(+db.cfg.fiadoMax||40)/100;
 const fl=pend<=0?'g':(ratio>mx||old)?'r':(ratio>mx/2||base===0)?'y':'g';
 const zero=P.filter(p=>p.stock<=0).length,low=P.filter(p=>p.stock>0&&p.stock<=3).length,sl=zero+low?'y':'g';
 const days=db.cfg.lastBackup?Math.floor((Date.now()-db.cfg.lastBackup)/864e5):null;
 const bl=days===null?((db.products.filter(x=>!x.ex).length>=3||(db.cfg.sold||0)>0)?'y':'g'):days>=21?'r':days>=7?'y':'g';
 const items=[{k:'fiado',l:fl,t:pend>0?'Fiados por cobrar: '+money(pend)+(base>0?' ('+Math.round(ratio*100)+'% de tus ventas)':'')+(old?' · '+old+' con más de 30 días':''):'Sin fiados pendientes',go:'fiado',btn:'Cobrar'},
  {k:'stock',l:sl,t:zero+low?(zero?zero+' agotado'+(zero>1?'s':'')+(low?' y ':''):'')+(low?low+' con stock bajo':''):'Stock en orden',go:'stock',btn:'Ver stock'},
  {k:'bk',l:bl,t:days===null?'Aún sin respaldo':'Respaldo hace '+days+' día'+(days===1?'':'s'),go:'bk',btn:'Respaldar'}];
 const all=items.map(i=>i.l),lv=all.indexOf('r')>-1?'r':all.indexOf('y')>-1?'y':'g',first=items.find(i=>i.l===lv);
 return{items,lv,text:lv==='g'?'Tu negocio va saludable':(lv==='r'?'Atención: ':'Ojo: ')+first.t}}
function semHTML(){const h=health();if(!h)return'';return'<button class="sem" data-a="sem"><i class="dot '+h.lv+'"></i><span class="grow">'+esc(h.text)+'</span><span class="muted">›</span></button>'}
Object.assign(A,{sem(){const h=health();if(!h)return;sheet('<h3>Salud de tu negocio</h3>'+h.items.map(i=>'<div class="cl"><i class="dot '+i.l+'"></i><div class="grow">'+esc(i.t)+'</div>'+(i.l==='g'?'':'<button class="btn ghost sm" data-a="semgo" data-g="'+i.go+'">'+i.btn+'</button>')+'</div>').join('')+'<p class="muted">Rojo: demasiado dinero atrapado en fiados (más de '+(+db.cfg.fiadoMax||40)+'% de tus ventas) o deudas de más de 30 días. Amarillo: stock crítico o respaldo viejo.</p><button class="btn ghost" data-a="sclose">Cerrar</button>','sem')},
 semgo(b){closeSheet(b.closest('.sw'));const g=b.dataset.g;if(g==='bk')return A.bk();if(g==='stock')ui.sc='stock';setTab(g)}});

/* ---------- flyers en canvas ---------- */
const THEMES={noche:{bg:['#0B0F2A','#2A1B6B'],ink:'#FFFFFF',sub:'#C9CEF5',acc:'#6BFDFD',accInk:'#0B0F2A',card:'rgba(255,255,255,.10)'},claro:{bg:['#FFFFFF','#E3E7FF'],ink:'#151A33',sub:'#5B6188',acc:'#0901F3',accInk:'#FFFFFF',card:'#FFFFFF'},vivo:{bg:['#FF9A3C','#E8366D'],ink:'#FFFFFF',sub:'#FFE9DA',acc:'#FFFFFF',accInk:'#C21E56',card:'rgba(255,255,255,.2)'}};
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function fit(x,t,mw){if(x.measureText(t).width<=mw)return t;while(t.length>1&&x.measureText(t+'…').width>mw)t=t.slice(0,-1);return t+'…'}
function wrap(x,t,mw,max){const words=String(t).split(/\s+/),L=[];let c='';for(const w of words){const n=c?c+' '+w:w;if(!c||x.measureText(n).width<=mw)c=n;else{L.push(c);c=w}}if(c)L.push(c);if(L.length>max){L.length=max;L[max-1]=L[max-1]+'…'}return L.map(l=>fit(x,l,mw))}
async function imgEl(src){const i=new Image();i.src=src;if(i.decode)await i.decode();else await new Promise(r=>{i.onload=i.onerror=r});return i}
async function drawFlyer(cv,W,H,o){const alive=o.alive||(()=>true),T=THEMES[o.theme]||THEMES.noche,s=W/1080,story=H>W*1.2;let ph=null,lgi=null;const lg=IMG.cache.get('logo');
 try{if(o.photo)ph=await imgEl(o.photo)}catch(e){}try{if(lg)lgi=await imgEl(lg)}catch(e){}
 if(!alive())return;cv.width=W;cv.height=H;const x=cv.getContext('2d');
 const g=x.createLinearGradient(0,0,W*.4,H);g.addColorStop(0,T.bg[0]);g.addColorStop(1,T.bg[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
 const F=(w,z)=>w+' '+(z*s)+'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',m=60*s,hy=(story?70:40)*s,hs=(story?110:84)*s;let tx=m;
 if(lgi){x.save();rr(x,m,hy,hs,hs,hs*.24);x.clip();x.drawImage(lgi,m,hy,hs,hs);x.restore();tx=m+hs+22*s}
 x.textBaseline='middle';x.textAlign='left';x.fillStyle=T.ink;x.font=F('800',story?54:44);x.fillText(fit(x,biz(),W-tx-m),tx,hy+hs/2);
 const py=hy+hs+(story?50:30)*s,pH=(story?820:430)*s,pW=W-2*m;
 x.save();rr(x,m,py,pW,pH,36*s);x.clip();
 if(ph){const k=Math.max(pW/ph.width,pH/ph.height),dw=ph.width*k,dh=ph.height*k;x.drawImage(ph,m+(pW-dw)/2,py+(pH-dh)/2,dw,dh)}
 else{x.fillStyle=T.card;x.fillRect(m,py,pW,pH);x.fillStyle=T.acc;x.font=F('800',story?420:260);x.textAlign='center';x.fillText(o.p.name.trim().charAt(0).toUpperCase(),W/2,py+pH/2)}
 x.restore();
 if(o.tag){x.font=F('800',46);x.textAlign='center';const tw=x.measureText(o.tag).width+60*s,th=84*s;x.fillStyle=T.acc;rr(x,m+24*s,py+24*s,tw,th,th/2);x.fill();x.fillStyle=T.accInk;x.fillText(o.tag,m+24*s+tw/2,py+24*s+th/2)}
 x.textAlign='left';let y=py+pH+(story?75:48)*s;const lh=(story?100:72)*s;
 x.fillStyle=T.ink;x.font=F('800',story?86:62);const nl=wrap(x,o.p.name,pW,2);nl.forEach((l,i)=>x.fillText(l,m,y+i*lh));y+=nl.length*lh-lh*.25;
 if(o.p.desc){x.fillStyle=T.sub;x.font=F('500',story?44:38);const dl=wrap(x,o.p.desc,pW,story?2:1),dh=(story?58:50)*s;dl.forEach((l,i)=>x.fillText(l,m,y+dh*.6+i*dh));y+=dl.length*dh+dh*.2}
 x.font=F('800',story?120:90);const pt=money(o.p.price),pw=x.measureText(pt).width+90*s,pHh=(story?170:130)*s;y+=(story?24:10)*s;
 x.fillStyle=T.acc;rr(x,m,y,pw,pHh,pHh/2);x.fill();x.fillStyle=T.accInk;x.textAlign='center';x.fillText(pt,m+pw/2,y+pHh/2+4*s);
 x.textAlign=story?'left':'left';x.fillStyle=T.sub;const ft=o.line||'Pídelo por WhatsApp';
 if(story){x.font=F('600',50);x.fillText(fit(x,ft,pW),m,H-215*s);if(db.cfg.phone){x.fillStyle=T.acc;x.font=F('800',66);x.fillText(db.cfg.phone,m,H-140*s)}}
 else{x.font=F('700',40);x.fillText(fit(x,ft+(db.cfg.phone?' · '+db.cfg.phone:''),pW),m,H-70*s)}
 if(!LIC){x.globalAlpha=.55;x.fillStyle=T.sub;x.font=F('500',story?30:24);x.textAlign='center';x.fillText('Hecho con EMP · versión de prueba',W/2,H-(story?50:26)*s);x.globalAlpha=1}}
async function flyerBlob(p,f,photo){const W=1080,H=f.fmt==='sq'?1080:1920,cv=document.createElement('canvas');await drawFlyer(cv,W,H,{p,theme:f.theme,tag:f.tag,line:f.line,photo});const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.9));cv.width=cv.height=0;return b}
async function flDraw(){const f=ui.fl;if(!f)return;const t=++f.tok,cv=$('#fl_cv');if(!cv)return;const p=prod(f.id);if(!p)return;const sq=f.fmt==='sq';$('#fl_img').classList.add('hide');cv.classList.remove('hide');
 await drawFlyer(cv,360,sq?360:640,{p,theme:f.theme,tag:f.tag,line:f.line,photo:IMG.cache.get(pk(p.id,+f.ph||0)),alive:()=>f.tok===t&&!!$('#fl_cv')})}
function openFlyer(id){const p=prod(id);if(!p)return;ui.fl={id,theme:'noche',fmt:'story',tag:'',line:'',ph:0,tok:0};
 const seg=(k,arr,cur)=>'<div class="seg">'+arr.map(a=>'<button data-a="flo" data-k="'+k+'" data-v="'+a[0]+'" class="'+(a[0]===cur?'on':'')+'">'+a[1]+'</button>').join('')+'</div>';
 sheet('<h3>Flyer para estados</h3><div style="text-align:center"><canvas id="fl_cv" style="width:100%;max-width:300px;border-radius:14px;background:#e9eaf3"></canvas><img id="fl_img" alt="" class="hide" style="width:100%;max-width:300px;border-radius:14px"></div><span class="lb">Formato</span>'+seg('fmt',[['story','Estado (vertical)'],['sq','Cuadrado']],'story')+'<span class="lb">Estilo</span>'+seg('theme',[['noche','Noche'],['claro','Claro'],['vivo','Vivo']],'noche')+'<span class="lb">Etiqueta</span>'+seg('tag',[['','Ninguna'],['NUEVO','Nuevo'],['OFERTA','Oferta'],['ÚLTIMAS','Últimas']],'')
 +(p.n>1?'<span class="lb">Foto del flyer</span>'+seg('ph',PHI.slice(0,p.n).map(i=>[String(i),(p.n>5?'':'Foto ')+(i+1)]),'0'):'')+'<span class="lb">Frase final (opcional)</span><input id="fl_line" maxlength="40" placeholder="Pídelo por WhatsApp"><button class="btn pri" data-a="flshare">Compartir o guardar imagen</button><button class="btn ghost" data-a="sclose">Cerrar</button>','fl');flDraw()}
Object.assign(A,{flyer(b){closeSheet(sheetEl('prod'));openFlyer(b.dataset.id)},
 flo(b){ui.fl[b.dataset.k]=b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));flDraw()},
 async flshare(){const f=ui.fl,p=prod(f.id);if(!p)return;toast('Creando imagen…');const kk=pk(p.id,+f.ph||0),full=await IMG.getFull(kk),blob=await flyerBlob(p,f,typeof full==='string'?full:IMG.cache.get(kk));if(!blob)return toast('No se pudo crear la imagen');
  const name='flyer-'+norm(p.name).replace(/[^a-z0-9]+/g,'-').slice(0,30)+'.jpg',file=new File([blob],name,{type:'image/jpeg'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});return}}catch(e){if(e&&e.name==='AbortError')return}
  const url=URL.createObjectURL(blob);try{const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()}catch(e){}
  const im=$('#fl_img');if(im){im.src=url;im.classList.remove('hide');$('#fl_cv').classList.add('hide')}toast('Si no se descargó, mantén presionada la imagen para guardarla')}});

/* ---------- puente asesor IA ---------- */
const AI_TASKS={estados:['Estados de WhatsApp para vender más','Escribe 3 textos cortos para estados de WhatsApp que me ayuden a vender hoy. Usa mis productos reales con su precio y termina con un llamado a la acción claro.'],
 liquidar:['Liquidar lo que me sobra','Tengo producto que no se ha vendido. Dame 3 ideas de promoción y 3 mensajes cortos para liquidarlo hoy sin perder dinero.'],
 combos:['Ideas de combos y promociones','Propón 3 combos o promociones con mis productos, con precio sugerido y la razón por la que funcionarían.'],
 cobrar:['Cobrar sin pena','Redacta 3 mensajes de cobro por WhatsApp (amable, firme y último aviso) para clientes con saldo pendiente. Deja [NOMBRE] y [MONTO] como campos a rellenar.'],
 presupuesto:['Explicar un precio al cliente','Redacta un mensaje corto y respetuoso para explicarle a un cliente por qué este producto o servicio cuesta lo que cuesta, con palabras sencillas.'],
 analisis:['Analizar mi caja y planear mañana','Analiza el resumen de mi caja y dime 3 acciones concretas para mañana.']};
function aiPrompt(){const a=ui.ai,P=db.products,c=cajaNow();let t='Actúa como asesor de ventas para microemprendedores de Latinoamérica. Responde en español neutro, breve y práctico, listo para copiar y pegar en WhatsApp.\n\nMi negocio: "'+biz()+'" (moneda '+db.cfg.cur+'). Vendo por WhatsApp.\n';
 if(P.length)t+='Mis productos y servicios:\n'+P.slice(0,15).map(p=>'- '+p.name+': '+money(p.price)+(p.type==='p'?' (quedan '+p.stock+')':' (servicio)')).join('\n')+'\n';
 const low=P.filter(p=>p.type==='p'&&p.stock>0&&p.stock<=3).map(p=>p.name);if(low.length)t+='Stock bajo: '+low.slice(0,6).join(', ')+'.\n';
 if(c.n)t+='Hoy llevo '+c.n+' ventas por '+money(c.sales)+'.\n';else if(db.closes[0])t+='Mi último cierre: '+db.closes[0].n+' ventas por '+money(db.closes[0].sales)+'.\n';
 const pe=db.fiados.filter(f=>!f.done);if(pe.length)t+='Tengo '+pe.length+' clientes con saldo pendiente por '+money(pendingTotal())+'.\n';
 if(a.k==='presupuesto'){const p=prod(a.pid);if(p)t+='\nProducto o servicio a explicar: '+p.name+' a '+money(p.price)+(p.desc?' ('+p.desc+')':'')+'.\n'}
 return(t+'\nTarea: '+AI_TASKS[a.k][1]).slice(0,3200)}
function aiHTML(){const a=ui.ai;return'<h3>Asesor IA</h3><p class="muted" style="margin-top:-6px">Elige qué necesitas. EMP arma la pregunta con tus datos (sin teléfonos ni nombres de clientes) y la abres en tu IA gratuita favorita.</p>'+Object.keys(AI_TASKS).map(k=>'<button class="btn '+(a.k===k?'pri':'ghost')+'" style="margin-top:6px;justify-content:flex-start;text-align:left" data-a="aik" data-k="'+k+'">'+AI_TASKS[k][0]+'</button>').join('')
 +(a.k==='presupuesto'&&db.products.length?'<span class="lb">¿Sobre cuál producto o servicio?</span><select id="ai_p">'+db.products.map(p=>'<option value="'+p.id+'"'+(a.pid===p.id?' selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select>':'')
 +'<span class="lb">Tu pregunta lista</span><pre class="msg" id="ai_pre">'+esc(aiPrompt())+'</pre><button class="btn pri" data-a="aigo" data-t="chatgpt">Abrir en ChatGPT</button><button class="btn ghost" data-a="aigo" data-t="gemini">Copiar y abrir Gemini</button><button class="btn ghost" data-a="aigo" data-t="meta">Copiar y abrir Meta AI</button><button class="btn ghost" data-a="aigo" data-t="copy">Solo copiar</button>'}
Object.assign(A,{ai(){ui.ai={k:'estados',pid:db.products[0]?db.products[0].id:''};sheet(aiHTML(),'ai')},
 aik(b){ui.ai.k=b.dataset.k;const w=sheetEl('ai'),y=w.querySelector('.sh').scrollTop;w.querySelector('.sh').innerHTML=aiHTML();w.querySelector('.sh').scrollTop=y},
 aigo(b){const p=aiPrompt(),t=b.dataset.t;
  if(t==='chatgpt'){if(p.length<1800)openUrl('https://chatgpt.com/?q='+encodeURIComponent(p));else{copy(p);openUrl('https://chatgpt.com/');toast('Pregunta copiada: pégala en ChatGPT')}}
  else if(t==='gemini'){copy(p);openUrl('https://gemini.google.com/app')}else if(t==='meta'){copy(p);openUrl('https://www.meta.ai/')}else copy(p)}});
