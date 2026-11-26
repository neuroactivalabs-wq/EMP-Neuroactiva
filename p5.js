/* ---------- Fase 5: PDF propio (sin librerías), respaldo en PDF y carpeta ---------- */
const PDF=(()=>{
 const NORM={'“':'"','”':'"','‘':"'",'’':"'",'–':'-','—':'-','…':'...','•':'·','→':'>','✓':'v'};
 const norm=s=>String(s==null?'':s).replace(/[“”‘’–—…•→✓]/g,c=>NORM[c]);
 const esc=s=>norm(s).replace(/[\\()]/g,'\\$&').replace(/[^\x20-\x7e\xa0-\xff]/g,'').replace(/[\xa0-\xff]/g,c=>'\\'+c.charCodeAt(0).toString(8).padStart(3,'0'));
 const col=h=>{h=h.replace('#','');return[0,2,4].map(i=>(parseInt(h.substr(i,2),16)/255).toFixed(3)).join(' ')};
 let mc;const W=(s,sz,b)=>{mc=mc||document.createElement('canvas').getContext('2d');mc.font=(b?'bold ':'')+sz+'px Helvetica,Arial,sans-serif';return mc.measureText(norm(s)).width};
 const fit=(s,sz,b,mw)=>{s=norm(s);if(W(s,sz,b)<=mw)return s;while(s.length>1&&W(s+'...',sz,b)>mw)s=s.slice(0,-1);return s.trimEnd()+'...'};
 const latin=s=>{const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;return u};
 function doc(){const pages=[],imgs=[];let cur=null;
  const d={W:595,H:842,
   page(){cur={c:[]};pages.push(cur);return d},
   text(x,y,s,sz,o){o=o||{};s=norm(s);if(o.r)x-=W(s,sz,o.b);else if(o.c)x-=W(s,sz,o.b)/2;cur.c.push('BT /F'+(o.b?2:1)+' '+sz+' Tf '+col(o.col||'#151A33')+' rg 1 0 0 1 '+x.toFixed(2)+' '+(d.H-y).toFixed(2)+' Tm ('+esc(s)+') Tj ET')},
   rect(x,y,w,h,c){cur.c.push(col(c)+' rg '+x.toFixed(2)+' '+(d.H-y-h).toFixed(2)+' '+w.toFixed(2)+' '+h.toFixed(2)+' re f')},
   rr(x,y,w,h,r,c){r=Math.min(r,w/2,h/2);const k=.5523*r,X=x,Y=d.H-y-h,f=n=>n.toFixed(2);
    cur.c.push(col(c)+' rg '+f(X+r)+' '+f(Y)+' m '+f(X+w-r)+' '+f(Y)+' l '+f(X+w-r+k)+' '+f(Y)+' '+f(X+w)+' '+f(Y+r-k)+' '+f(X+w)+' '+f(Y+r)+' c '+f(X+w)+' '+f(Y+h-r)+' l '+f(X+w)+' '+f(Y+h-r+k)+' '+f(X+w-r+k)+' '+f(Y+h)+' '+f(X+w-r)+' '+f(Y+h)+' c '+f(X+r)+' '+f(Y+h)+' l '+f(X+r-k)+' '+f(Y+h)+' '+f(X)+' '+f(Y+h-r+k)+' '+f(X)+' '+f(Y+h-r)+' c '+f(X)+' '+f(Y+r)+' l '+f(X)+' '+f(Y+r-k)+' '+f(X+r-k)+' '+f(Y)+' '+f(X+r)+' '+f(Y)+' c f')},
   line(x1,y1,x2,y2,c,w){cur.c.push(col(c)+' RG '+(w||.6)+' w '+x1.toFixed(2)+' '+(d.H-y1).toFixed(2)+' m '+x2.toFixed(2)+' '+(d.H-y2).toFixed(2)+' l S')},
   addImg(bytes,w,h){imgs.push({bytes,w,h});return imgs.length-1},
   img(i,x,y,w,h){cur.c.push('q '+w.toFixed(2)+' 0 0 '+h.toFixed(2)+' '+x.toFixed(2)+' '+(d.H-y-h).toFixed(2)+' cm /Im'+i+' Do Q')},
   n(){return pages.length},pages,
   finish(o){o=o||{};const ch=[];let off=0;const offs=[];const put=x=>{const b=typeof x==='string'?latin(x):x;ch.push(b);off+=b.length};
    const nI=imgs.length,hasX=!!o.data,dataId=5+nI,p0=dataId+(hasX?1:0),infoId=p0+pages.length*2,N=infoId+1;
    const ob=(n,head,st)=>{offs[n]=off;put(n+' 0 obj\n'+head);if(st){put('\nstream\n');put(st);put('\nendstream\nendobj\n')}else put('\nendobj\n')};
    put('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
    ob(1,'<< /Type /Catalog /Pages 2 0 R'+(hasX?' /EMPData '+dataId+' 0 R':'')+' >>');
    ob(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(p0+i*2+1)+' 0 R').join(' ')+'] >>');
    ob(3,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    ob(4,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    imgs.forEach((im,i)=>ob(5+i,'<< /Type /XObject /Subtype /Image /Width '+im.w+' /Height '+im.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+im.bytes.length+' >>',im.bytes));
    if(hasX){const s=latin(o.data);ob(dataId,'<< /Length '+s.length+' >>',s)}
    const res='<< /Font << /F1 3 0 R /F2 4 0 R >> /XObject << '+imgs.map((_,i)=>'/Im'+i+' '+(5+i)+' 0 R').join(' ')+' >> >>';
    pages.forEach((p,i)=>{let c=p.c.join('\n');if(o.footer)c+='\nBT /F1 8 Tf '+col('#8A90B4')+' rg 1 0 0 1 40 22 Tm ('+esc(o.footer)+') Tj ET\nBT /F1 8 Tf '+col('#8A90B4')+' rg 1 0 0 1 '+(555-W('Pág. '+(i+1)+' de '+pages.length,8)).toFixed(2)+' 22 Tm ('+esc('Pág. '+(i+1)+' de '+pages.length)+') Tj ET';const s=latin(c);
     ob(p0+i*2,'<< /Length '+s.length+' >>',s);ob(p0+i*2+1,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources '+res+' /Contents '+(p0+i*2)+' 0 R >>')});
    ob(infoId,'<< /Title ('+esc(o.title||'EMP')+') /Producer (EMP) >>');
    const xr=off;put('xref\n0 '+N+'\n0000000000 65535 f \n');for(let i=1;i<N;i++)put(String(offs[i]).padStart(10,'0')+' 00000 n \n');
    put('trailer\n<< /Size '+N+' /Root 1 0 R /Info '+infoId+' 0 R >>\nstartxref\n'+xr+'\n%%EOF\n');
    return new Blob(ch,{type:'application/pdf'})}};
  return d}
 async function jpg(src,maxPx){const im=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src}),w0=im.naturalWidth||im.width,h0=im.naturalHeight||im.height,r=Math.min(1,(maxPx||400)/Math.max(w0,h0)),w=Math.max(1,Math.round(w0*r)),h=Math.max(1,Math.round(h0*r)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);const u=c.toDataURL('image/jpeg',.85),b=atob(u.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);c.width=c.height=0;return{bytes:a,w,h}}
 const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)};
 async function pack(str){let mode='r',body=btoa(unescape(encodeURIComponent(str)));
  try{if(window.CompressionStream){const cs=new CompressionStream('deflate'),w=cs.writable.getWriter();w.write(new TextEncoder().encode(str));w.close();body=b64(new Uint8Array(await new Response(cs.readable).arrayBuffer()));mode='z'}}catch(e){mode='r';body=btoa(unescape(encodeURIComponent(str)))}
  return'EMPDATA1\n'+mode+'\n'+body+'\nENDEMP'}
 async function unpack(u8){const s=new TextDecoder('latin1').decode(u8),i=s.indexOf('EMPDATA1\n');if(i<0)return null;const e=s.indexOf('\nENDEMP',i);if(e<0)return null;const mode=s.charAt(i+9),body=s.slice(i+11,e),bin=atob(body);
  if(mode==='z'){const a=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)a[k]=bin.charCodeAt(k);const ds=new DecompressionStream('deflate'),w=ds.writable.getWriter();w.write(a);w.close();return await new Response(ds.readable).text()}
  return decodeURIComponent(escape(bin))}
 return{doc,jpg,pack,unpack,W,fit,norm}})();

async function readBackup(file){const u8=new Uint8Array(await file.arrayBuffer());
 if(u8[0]===0x25&&u8[1]===0x50&&u8[2]===0x44&&u8[3]===0x46){const t=await PDF.unpack(u8);if(!t)throw new Error('Este PDF no es un respaldo de EMP');return t}
 return new TextDecoder().decode(u8)}

async function backupPDF(full){const json=await exportData(full),d=PDF.doc(),c=db.cfg,now=new Date(),dt=now.toLocaleDateString('es',{day:'numeric',month:'long',year:'numeric'});
 let lg=null;try{const im=await PDF.jpg(IMG.cache.get('logo')||LOGO,300);lg={i:d.addImg(im.bytes,im.w,im.h)}}catch(e){}
 const BLUE='#2A3FF2',INK='#151A33',MUT='#6B7194',BG='#EEF0FA';let y=0;
 const head=()=>{d.page();d.rect(0,0,595,96,'#0B1030');if(lg)d.img(lg.i,40,20,56,56);d.text(lg?110:40,50,PDF.fit(c.name||'Mi negocio',22,true,380),22,{b:1,col:'#FFFFFF'});d.text(lg?110:40,72,'Respaldo de EMP · Empieza, emprende, empodérate',10,{col:'#6bfdfd'});d.text(555,50,dt,10,{r:1,col:'#FFFFFF'});d.text(555,66,full?'Con fotos':'Ligero',9,{r:1,col:'#6bfdfd'});y=126};
 const cont=()=>{d.page();d.rect(0,0,595,36,'#0B1030');d.text(40,23,PDF.fit(c.name||'Mi negocio',11,true,300)+' · Respaldo EMP',11,{b:1,col:'#FFFFFF'});y=64};
 const need=h=>{if(y+h>800)cont()};
 const sec=t=>{need(60);d.text(40,y,t,13,{b:1,col:BLUE});d.line(40,y+6,555,y+6,'#D9DCF2',.8);y+=26};
 head();
 const sold=db.sales.reduce((a,s)=>a+(+s.total||0),0),real=db.products.filter(p=>!p.ex);
 const stats=[['Productos',String(real.length)],['Ventas',String(db.sales.length)],['Total vendido',money(sold)],['Fiados pendientes',money(pendingTotal())]];
 stats.forEach((s,i)=>{const x=40+i*130;d.rr(x,y,121,56,10,BG);d.text(x+12,y+20,s[0],9,{col:MUT});d.text(x+12,y+43,PDF.fit(s[1],15,true,100),15,{b:1,col:INK})});y+=84;
 sec('Catálogo y stock ('+real.length+')');
 d.rect(40,y-12,515,20,BG);d.text(46,y+2,'Nombre',9,{b:1,col:MUT});d.text(290,y+2,'Categoría',9,{b:1,col:MUT});d.text(500,y+2,'Precio',9,{b:1,r:1,col:MUT});d.text(552,y+2,'Stock',9,{b:1,r:1,col:MUT});y+=22;
 if(!real.length){d.text(46,y,'Aún no hay productos.',10,{col:MUT});y+=20}
 real.forEach((p,i)=>{need(18);if(i%2)d.rect(40,y-11,515,17,'#F7F8FD');d.text(46,y,PDF.fit(p.name,10,0,230),10);d.text(290,y,PDF.fit(p.cat||'',10,0,120),10,{col:MUT});d.text(500,y,ptxt(p),10,{r:1});d.text(552,y,p.type==='s'?kindLabel(p):String(p.stock),10,{r:1,col:p.type==='p'&&p.stock<=0?'#D92D3A':INK});y+=17});
 y+=14;const pend=db.fiados.filter(f=>!f.done);sec('Fiados pendientes ('+pend.length+')');
 if(!pend.length){d.text(46,y,'Nadie te debe. ¡Excelente!',10,{col:MUT});y+=20}
 pend.forEach((f,i)=>{need(18);if(i%2)d.rect(40,y-11,515,17,'#F7F8FD');d.text(46,y,PDF.fit(f.client,10,1,130),10,{b:1});d.text(190,y,PDF.fit(f.concept||'',10,0,230),10,{col:MUT});d.text(552,y,money(saldo(f)),10,{r:1,b:1,col:'#D92D3A'});y+=17});
 y+=14;const rec=db.sales.slice(-40).reverse();sec('Ventas recientes (últimas '+rec.length+')');
 if(!rec.length){d.text(46,y,'Aún no hay ventas.',10,{col:MUT});y+=20}
 const PM={cash:'Efectivo',digital:'Digital',fiado:'Fiado'};
 rec.forEach((s,i)=>{need(18);if(i%2)d.rect(40,y-11,515,17,'#F7F8FD');d.text(46,y,new Date(s.ts).toLocaleDateString('es',{day:'2-digit',month:'short'}),10,{col:MUT});d.text(100,y,PDF.fit(summary(s.items),10,0,330),10);d.text(480,y,PM[s.method]||'',9,{r:1,col:MUT});d.text(552,y,money(s.total),10,{r:1,b:1});y+=17});
 y+=18;need(80);d.rr(40,y,515,64,12,'#E9FBFB');d.text(54,y+22,'Cómo restaurar este respaldo',11,{b:1,col:INK});d.text(54,y+38,'En EMP: Más > Respaldo > Elegir archivo de respaldo, y selecciona este PDF.',9.5,{col:MUT});d.text(54,y+52,'Guárdalo en un lugar seguro: contiene todos los datos de tu negocio'+(full?' y tus fotos.':'.'),9.5,{col:MUT});
 const data=await PDF.pack(json);
 const blob=d.finish({data,footer:'EMP · Respaldo de '+(c.name||'mi negocio'),title:'Respaldo EMP - '+(c.name||'')});
 const slug=PDF.norm(c.name||'negocio').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,30)||'negocio';
 return{blob,name:'EMP-Respaldo-'+slug+'-'+now.toISOString().slice(0,10)+(full?'-con-fotos':'')+'.pdf'}}

/* carpeta de respaldos (Chrome/Edge de escritorio y navegadores que lo permitan) */
const FS={can:()=>!!window.showDirectoryPicker,
 open(){return new Promise(res=>{try{const r=indexedDB.open('emp-fs',1);r.onupgradeneeded=()=>r.result.createObjectStore('h');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}})},
 async get(){const d=await this.open();if(!d)return null;return new Promise(res=>{try{const q=d.transaction('h').objectStore('h').get('dir');q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)}catch(e){res(null)}})},
 async set(h){const d=await this.open();if(!d)return;return new Promise(res=>{try{const t=d.transaction('h','readwrite');h?t.objectStore('h').put(h,'dir'):t.objectStore('h').delete('dir');t.oncomplete=t.onerror=()=>res()}catch(e){res()}})}};
async function saveBackup(blob,name){
 if(FS.can()){try{const h=await FS.get();if(h){let ok=(await h.queryPermission({mode:'readwrite'}))==='granted';if(!ok)ok=(await h.requestPermission({mode:'readwrite'}))==='granted';
   if(ok){const fh=await h.getFileHandle(name,{create:true}),w=await fh.createWritable();await w.write(blob);await w.close();return{how:'folder',where:h.name}}}}catch(e){}}
 const f=new File([blob],name,{type:'application/pdf'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return{how:'share'}}}catch(e){if(e&&e.name==='AbortError')return{how:'cancel'}}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();a.remove();return{how:'download'}}catch(e){}return{how:'fail'}}

async function bkHTML(){const h=FS.can()?await FS.get():null,d=db.cfg.lastBackup?'Último respaldo: '+new Date(db.cfg.lastBackup).toLocaleDateString('es'):'Aún no has hecho un respaldo';
 return'<h3>Respaldo</h3><p class="muted" style="margin-top:-6px">'+d+'. Se guarda como un PDF con tu resumen y todos tus datos para restaurar.</p>'
 +'<button class="btn pri" data-a="bkx" data-f="1">Respaldo en PDF (con fotos)</button><button class="btn ghost" data-a="bkx" data-f="0">Respaldo en PDF ligero (sin fotos)</button>'
 +'<span class="lb" style="margin-top:14px">Carpeta de respaldos</span>'
 +(FS.can()?'<div class="card"><b>'+(h?esc(h.name):'Sin carpeta elegida')+'</b><div class="muted">'+(h?'Los respaldos se guardan aquí automáticamente.':'Elige una carpeta y EMP guardará ahí cada respaldo.')+'</div></div><div class="row gap"><button class="btn ghost sm" data-a="bkdir">'+(h?'Cambiar carpeta':'Elegir o crear carpeta')+'</button>'+(h?'<button class="btn ghost sm" data-a="bkdirx">Quitar</button>':'')+'</div>'
  :'<div class="card muted">En el celular, al guardar el respaldo elige <b>Guardar en Archivos</b> o <b>Drive</b> y selecciona (o crea) la carpeta <b>Respaldos EMP</b>. El teléfono recuerda la última carpeta usada. También puedes enviarlo a tu chat de WhatsApp “Tú”.</div>')
 +'<button class="btn ghost" data-a="bkc" style="margin-top:10px">Copiar respaldo como texto</button><span class="lb" style="margin-top:14px">Restaurar</span><label class="filebtn" style="width:100%">Elegir archivo de respaldo (PDF)<input class="fi" id="impf" type="file" accept=".pdf,.json,application/pdf,application/json,text/plain,*/*"></label>'}
Object.assign(A,{async bk(){sheet(await bkHTML(),'bk')},
 async bkx(b){const full=b.dataset.f==='1';toast('Creando PDF…');let r;try{const o=await backupPDF(full);r=await saveBackup(o.blob,o.name)}catch(e){return toast('No se pudo crear el PDF')}
  if(r.how==='cancel')return;if(r.how==='fail')return toast('No se pudo guardar. Prueba “Copiar como texto”.');db.cfg.lastBackup=Date.now();save();toast(r.how==='folder'?'Respaldo guardado en '+r.where:r.how==='share'?'Respaldo enviado':'Respaldo descargado')},
 async bkdir(){try{const p=await window.showDirectoryPicker({id:'emp-respaldos',mode:'readwrite',startIn:'documents'});let h=p;try{h=await p.getDirectoryHandle('Respaldos EMP',{create:true})}catch(e){}await FS.set(h);toast('Carpeta lista: '+h.name);const w=sheetEl('bk');if(w)w.querySelector('.sh').innerHTML=await bkHTML()}catch(e){if(!e||e.name!=='AbortError')toast('No se pudo usar esa carpeta')}},
 async bkdirx(){await FS.set(null);const w=sheetEl('bk');if(w)w.querySelector('.sh').innerHTML=await bkHTML();toast('Carpeta quitada')}});
