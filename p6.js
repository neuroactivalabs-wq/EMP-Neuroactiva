/* ---------- Fase 6: facturación sencilla (imagen y PDF) ---------- */
const ic=()=>{const c=db.cfg;if(!c.inv)c.inv={};const d={tpl:'moderna',ruc:'',addr:'',foot:'¡Gracias por tu compra!',tax:0,next:1,title:'Factura',nf:true};for(const k in d)if(c.inv[k]===undefined)c.inv[k]=d[k];return c.inv};
const invNo=s=>{if(!s.inv){const i=ic();s.inv=Math.max(1,Math.floor(+i.next)||1);i.next=s.inv+1;save()}return String(s.inv).padStart(4,'0')};
const INVT={moderna:{n:'Moderna',hdr:['#0B0F2A','#2A1B6B'],hi:'#FFFFFF',hs:'#C9CEF5',acc:'#6BFDFD',ink:'#151A33',mut:'#6B7194',line:'#E3E6F4',th:'#EEF0FA',tot:'#0B0F2A',ti:'#FFFFFF',ta:'#6BFDFD'},
 clasica:{n:'Clásica',hdr:null,hi:'#151A33',hs:'#6B7194',acc:'#2A3FF2',ink:'#151A33',mut:'#6B7194',line:'#D9DCF2',th:'#EEF0FA',tot:'#2A3FF2',ti:'#FFFFFF',ta:'#FFFFFF',bar:'#2A3FF2'},
 minimal:{n:'Minimal',hdr:null,hi:'#111111',hs:'#777777',acc:'#111111',ink:'#111111',mut:'#808080',line:'#DDDDDD',th:'#F4F4F4',tot:'#111111',ti:'#FFFFFF',ta:'#FFFFFF'}};
const IF=(w,s)=>w+' '+s+'px -apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif';
async function paintInv(x,s,tplId,lgi,dry){const W=1080,m=60,T=INVT[tplId]||INVT.moderna,I=ic(),f=db.fiados.find(z=>z.sale===s.id);
 x.textBaseline='alphabetic';
 // fondo
 x.fillStyle='#FFFFFF';x.fillRect(0,0,W,6000);
 const ls=130,lx=m,ly=60,tw=lgi?520:620;x.font=IF('800',46);const NL=wrap(x,biz(),tw,2);x.font=IF('500',26);const info=[I.ruc?'RUC/ID: '+I.ruc:'',I.addr,db.cfg.phone?'WhatsApp: +'+(db.cfg.cc||'')+' '+db.cfg.phone:''].filter(Boolean).slice(0,3).map(l=>fit(x,l,tw));
 const HH=Math.max(270,ly+46+(NL.length-1)*52+44+(info.length-1)*34+36);
 if(T.hdr){const g=x.createLinearGradient(0,0,W,HH);g.addColorStop(0,T.hdr[0]);g.addColorStop(1,T.hdr[1]);x.fillStyle=g;x.fillRect(0,0,W,HH)}else if(T.bar){x.fillStyle=T.bar;x.fillRect(0,0,W,18)}
 // logo
 let tx=m;
 if(lgi){x.save();rr(x,lx,ly,ls,ls,26);x.clip();x.fillStyle='#0B0F2A';x.fillRect(lx,ly,ls,ls);x.drawImage(lgi,lx,ly,ls,ls);x.restore();tx=lx+ls+30}
 x.textAlign='left';x.fillStyle=T.hi;x.font=IF('800',46);NL.forEach((l,i)=>x.fillText(l,tx,ly+46+i*52));
 x.font=IF('500',26);x.fillStyle=T.hs;let ty=ly+46+(NL.length-1)*52+44;
 for(const l of info){x.fillText(l,tx,ty);ty+=34}
 x.textAlign='right';x.fillStyle=T.hi;x.font=IF('800',46);x.fillText(String(I.title||'Factura').toUpperCase(),W-m,ly+50);
 x.fillStyle=T.hs===T.hi?T.hi:(T.hdr?T.acc:T.acc);x.font=IF('800',36);x.fillText('N° '+invNo(s),W-m,ly+100);
 x.fillStyle=T.hs;x.font=IF('500',24);const d=new Date(s.ts);x.fillText(d.toLocaleDateString('es',{day:'2-digit',month:'long',year:'numeric'}),W-m,ly+138);x.fillText(d.toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'}),W-m,ly+170);
 let y=HH+60;
 // cliente / pago
 x.textAlign='left';x.fillStyle=T.mut;x.font=IF('700',22);x.fillText('CLIENTE',m,y);x.fillText('FORMA DE PAGO',W/2+20,y);
 x.fillStyle=T.ink;x.font=IF('700',34);x.fillText(fit(x,s.client||'Cliente',440),m,y+46);
 const PM={cash:'Efectivo',digital:'Pago digital',fiado:'Fiado (pendiente)'};x.fillText(PM[s.method]||'',W/2+20,y+46);
 if(s.phone){x.fillStyle=T.mut;x.font=IF('500',24);x.fillText(s.phone,m,y+82)}
 y+=130;
 // tabla
 x.fillStyle=T.th;rr(x,m,y,W-2*m,64,14);x.fill();x.fillStyle=T.mut;x.font=IF('700',22);x.textAlign='left';x.fillText('CANT.',m+24,y+41);x.fillText('DESCRIPCIÓN',m+150,y+41);x.textAlign='right';x.fillText('P. UNIT.',W-m-190,y+41);x.fillText('IMPORTE',W-m-24,y+41);y+=64;
 for(const it of s.items){x.font=IF('500',30);const L=wrap(x,iname(it),460,2),h=Math.max(76,L.length*38+34);
  x.fillStyle=T.ink;x.font=IF('700',30);x.textAlign='left';x.fillText(String(it.qty),m+24,y+h/2+10);
  x.font=IF('500',30);L.forEach((l,i)=>x.fillText(l,m+150,y+(h-L.length*38)/2+30+i*38));
  x.textAlign='right';x.fillStyle=T.mut;x.fillText(money(it.price)+(it.b==='m'?'/mes':''),W-m-190,y+h/2+10);x.fillStyle=T.ink;x.font=IF('700',30);x.fillText(money(it.price*it.qty),W-m-24,y+h/2+10);
  x.fillStyle=T.line;x.fillRect(m,y+h-1,W-2*m,2);y+=h}
 y+=30;
 // totales
 const row=(a,b,bold)=>{x.textAlign='left';x.fillStyle=T.mut;x.font=IF(bold?'800':'500',28);x.fillText(a,W/2+20,y);x.textAlign='right';x.fillStyle=T.ink;x.font=IF(bold?'800':'600',28);x.fillText(b,W-m-24,y);y+=46};
 const tx_=+I.tax||0;if(tx_>0){const sub=r2(s.total/(1+tx_/100));row('Subtotal',money(sub));row('Impuesto incluido ('+tx_+'%)',money(r2(s.total-sub)))}
 y+=6;x.fillStyle=T.tot;rr(x,W/2-20,y,W/2-m+20,110,24);x.fill();x.textAlign='left';x.fillStyle=T.ta;x.font=IF('800',30);x.fillText('TOTAL',W/2+14,y+66);x.textAlign='right';x.fillStyle=T.ti;x.font=IF('800',58);x.fillText(money(s.total),W-m-24,y+76);y+=110+36;
 if(s.method==='fiado'&&f){row('Abonado',money(f.paid));row('Saldo pendiente',money(saldo(f)),true)}
 // datos de pago (pendiente)
 if(s.method==='fiado'){const pi=payInfo().split('\n').slice(1);if(pi.length){y+=14;const hh=44+pi.length*40;x.fillStyle=T.th;rr(x,m,y,W-2*m,hh+20,20);x.fill();x.fillStyle=T.mut;x.font=IF('700',22);x.textAlign='left';x.fillText('DATOS PARA PAGAR',m+28,y+40);x.fillStyle=T.ink;x.font=IF('500',27);pi.forEach((l,i)=>x.fillText(fit(x,l,W-2*m-56),m+28,y+84+i*40));y+=hh+20+10}}
 // pie
 y+=40;x.textAlign='center';x.fillStyle=T.ink;x.font=IF('700',32);for(const l of wrap(x,I.foot||'',W-2*m,2)){x.fillText(l,W/2,y);y+=44}
 x.fillStyle=T.mut;x.font=IF('500',22);y+=14;if(I.nf!==false){x.fillText('Comprobante de venta · no es factura fiscal',W/2,y);y+=34}
 x.fillText(licensed()?'Hecho con EMP':'Hecho con EMP · versión de prueba',W/2,y);y+=50;return y}
async function drawInvoice(cv,s,tpl,lgi,scale){const m=document.createElement('canvas');m.width=1080;m.height=10;const H=await paintInv(m.getContext('2d'),s,tpl,lgi,true);m.width=m.height=0;
 cv.width=Math.round(1080*scale);cv.height=Math.round(H*scale);const x=cv.getContext('2d');x.setTransform(scale,0,0,scale,0,0);await paintInv(x,s,tpl,lgi,false);return H}
async function invLogo(){const l=IMG.cache.get('logo')||LOGO;try{return await imgEl(l)}catch(e){return null}}
async function invBlob(s,tpl){const cv=document.createElement('canvas');await drawInvoice(cv,s,tpl||ic().tpl,await invLogo(),1);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.92));const url=cv.toDataURL('image/jpeg',.9);const w=cv.width,h=cv.height;cv.width=cv.height=0;return{blob:b,url,w,h}}
function invMsg(s){const c=s.client?' '+s.client:'',f=db.fiados.find(z=>z.sale===s.id);let t='Hola'+c+' 👋 Te comparto tu '+String(ic().title||'factura').toLowerCase()+' *N° '+invNo(s)+'* de *'+biz()+'* por *'+money(s.total)+'*.';if(f&&saldo(f)>0)t+='\nQueda un saldo pendiente de *'+money(saldo(f))+'*.\n'+payInfo();return t+'\n¡Gracias por tu compra!'}
const invName=(s,e)=>'Factura-'+invNo(s)+'-'+norm(db.cfg.name||'negocio').replace(/[^a-z0-9]+/g,'-').slice(0,24)+'.'+e;
async function shareInv(s,how){toast('Creando factura…');const o=await invBlob(s,ui.iv&&ui.iv.id===s.id?ui.iv.tpl:ic().tpl);if(!o.blob)return toast('No se pudo crear la factura');
 if(how==='pdf'){const d=PDF.doc();d.page();const im=await PDF.jpg(o.url,1080),a=d.addImg(im.bytes,im.w,im.h);let w=515,h=w*o.h/o.w;if(h>760){h=760;w=h*o.w/o.h}d.img(a,(595-w)/2,40,w,h);const pb=d.finish({title:'Factura '+invNo(s)});return await outFile(new File([pb],invName(s,'pdf'),{type:'application/pdf'}),'')}
 const f=new File([o.blob],invName(s,'jpg'),{type:'image/jpeg'});return await outFile(f,how==='wa'?invMsg(s):'',how==='wa'?s.phone:null)}
async function outFile(f,text,phone){try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share(text?{files:[f],text}:{files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove()}catch(e){}
 if(text){toast('Imagen descargada. Adjúntala en el chat de WhatsApp.');setTimeout(()=>sendWA(phone||'',text),900)}else toast('Archivo descargado')}
async function invDraw(){const v=ui.iv;if(!v)return;const cv=$('#inv_cv');if(!cv)return;const s=db.sales.find(z=>z.id===v.id);if(!s)return;const t=++v.tok;const lg=await invLogo();if(v.tok!==t||!$('#inv_cv'))return;await drawInvoice(cv,s,v.tpl,lg,.5);cv.style.width='100%'}
function openInv(id){const s=db.sales.find(z=>z.id===id);if(!s)return;const I=ic();ui.iv={id,tpl:I.tpl,tok:0};invNo(s);
 const seg='<div class="seg">'+Object.keys(INVT).map(k=>'<button data-a="invt" data-v="'+k+'" class="'+(k===I.tpl?'on':'')+'">'+INVT[k].n+'</button>').join('')+'</div>';
 sheet('<h3>'+esc(I.title||'Factura')+' N° '+invNo(s)+'</h3><div style="text-align:center"><canvas id="inv_cv" style="width:100%;border-radius:12px;box-shadow:0 2px 14px rgba(21,26,51,.15);background:#fff"></canvas></div><span class="lb">Plantilla</span>'+seg
  +'<button class="btn wa" data-a="invsend" data-id="'+id+'" data-h="wa">Enviar por WhatsApp</button><div class="row gap"><button class="btn ghost" data-a="invsend" data-id="'+id+'" data-h="img" style="flex:1">Guardar imagen</button><button class="btn ghost" data-a="invsend" data-id="'+id+'" data-h="pdf" style="flex:1">Guardar PDF</button></div><button class="btn ghost" data-a="invset">⚙️ Datos de factura</button><button class="btn ghost" data-a="sclose">Cerrar</button>','inv');invDraw()}
function invSetHTML(){const I=ic();const seg=(k,arr,cur)=>'<div class="seg">'+arr.map(a=>'<button data-a="invseg" data-k="'+k+'" data-v="'+a+'" class="'+(a===cur?'on':'')+'">'+a+'</button>').join('')+'</div>';
 return'<h3>Datos de factura</h3><p class="muted" style="margin-top:-6px">Aparecen en tus facturas junto al logo y el nombre de tu negocio.</p><span class="lb">RUC / ID fiscal (opcional)</span><input id="iv_ruc" value="'+esc(I.ruc)+'"><span class="lb">Dirección (opcional)</span><input id="iv_addr" maxlength="80" value="'+esc(I.addr)+'"><span class="lb">Mensaje al pie</span><input id="iv_foot" maxlength="70" value="'+esc(I.foot)+'">'
 +'<span class="lb">Título del documento</span>'+seg('title',['Factura','Recibo','Nota de venta'],I.title)+'<span class="lb">Impuesto incluido en tus precios (%), 0 si no aplica</span><input id="iv_tax" inputmode="decimal" value="'+(+I.tax||0)+'"><span class="lb">Próximo número de factura</span><input id="iv_next" inputmode="numeric" value="'+I.next+'">'
 +'<label class="card row" style="gap:10px"><input type="checkbox" id="iv_nf" '+(I.nf!==false?'checked':'')+' style="width:22px;height:22px"><span class="grow">Mostrar “Comprobante de venta · no es factura fiscal”<small class="muted" style="display:block">Desmárcalo solo si emites facturas fiscales autorizadas.</small></span></label><button class="btn pri" data-a="invsave">Guardar</button><button class="btn ghost" data-a="sclose">Cancelar</button>'}
function invListHTML(){const L=db.sales.slice(-40).reverse();return'<h3>Facturas</h3><button class="btn ghost" data-a="invset" style="margin-top:0">⚙️ Datos de factura</button>'+(L.length?L.map(s=>'<div class="card row"><div class="grow"><b>'+(s.inv?'N° '+String(s.inv).padStart(4,'0')+' · ':'')+esc(s.client||'Venta')+'</b><div class="muted">'+new Date(s.ts).toLocaleDateString('es',{day:'2-digit',month:'short'})+' · '+money(s.total)+'</div></div><button class="btn ghost sm" data-a="inv" data-id="'+s.id+'">'+(s.inv?'Ver':'Crear')+'</button></div>').join(''):'<div class="empty">Aún no hay ventas. Cuando registres una, aquí podrás crear su factura.</div>')+'<button class="btn ghost" data-a="sclose">Cerrar</button>'}
Object.assign(A,{inv(b){closeSheet(b.closest('.sw'));openInv(b.dataset.id)},
 invs(){sheet(invListHTML(),'invs')},
 invt(b){ui.iv.tpl=b.dataset.v;ic().tpl=b.dataset.v;save();b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));invDraw()},
 invsend(b){const s=db.sales.find(z=>z.id===b.dataset.id);if(s)shareInv(s,b.dataset.h)},
 invset(b){const w=b.closest('.sw'),back=w&&w.dataset.k==='inv'?ui.iv:null;closeSheet(w);ui.ivBack=back?back.id:null;sheet(invSetHTML(),'invset')},
 invseg(b){ic()[b.dataset.k]=b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))},
 invsave(b){const I=ic();I.ruc=val('iv_ruc').trim();I.addr=val('iv_addr').trim();I.foot=val('iv_foot').trim();I.tax=Math.min(50,Math.max(0,num(val('iv_tax'))));I.next=Math.max(1,Math.floor(num(val('iv_next')))||1);I.nf=!!$('#iv_nf').checked;save();closeSheet(b.closest('.sw'));toast('Datos de factura guardados');if(ui.ivBack)openInv(ui.ivBack)}});
