/* ---------- Fase 9: contador de descripción + guías (ver más abajo) ---------- */
document.addEventListener('input',e=>{if(e.target.id==='p_desc'){const c=$('#p_dc');if(c)c.textContent=e.target.value.length+'/1000'}});

/* ---------- Guías de una página (estilo Pinterest) ---------- */
const GCATS=['Todas','Empezar','Vender','Cobrar','Crecer','Seguridad'];
const GUIDES=[
 {id:'catalogo',cat:'Empezar',i:'🚀',t:'Arranca tu catálogo en 10 minutos',s:'Tu negocio ordenado desde hoy, sin libretas.',c:['#2A3FF2','#6B3BFF'],
  st:[['Elige tu tipo de negocio','En Catálogo › Cargar lista / ejemplos hay 10 catálogos listos para editar.'],['Ajusta precios y nombres','Toca cada producto y déjalo a tu manera. Borra lo que no vendes.'],['O pega tu lista','Escribe «Nombre ; Precio ; Stock ; Categoría» y EMP crea todo de una vez.'],['Agrega fotos y descripción','Hasta 12 fotos por producto y una descripción de hasta 1000 letras.'],['Pon los datos de tu negocio','En Más › Mi negocio y pagos: nombre, logo, WhatsApp y cómo te pagan.']],
  tip:'Empieza con tus 10 productos más vendidos. El resto lo agregas con calma.',go:'Catálogo › Cargar lista',to:['tab','cat']},
 {id:'fotos',cat:'Empezar',i:'📸',t:'Fotos que venden con tu celular',s:'No necesitas cámara profesional, solo seguir estos pasos.',c:['#FF7A59','#E8366D'],
  st:[['Busca luz natural','Junto a una ventana o en la sombra del día. Evita el flash.'],['Usa un fondo limpio','Una pared lisa, una tela o una cartulina. Sin cosas alrededor.'],['Acércate y céntralo','El producto debe ocupar dos tercios de la foto.'],['Toma de 3 a 5 ángulos','De frente, un detalle, en uso, el empaque y el tamaño con tu mano.'],['Elige la principal','En el producto, toca una foto para hacerla la principal.']],
  tip:'La foto principal vende; las otras convencen.',go:'Catálogo › tu producto › Fotos',to:['tab','cat']},
 {id:'vender',cat:'Vender',i:'🛒',t:'Vende en 3 toques',s:'Del producto al pedido listo, sin complicarte.',c:['#12A150','#0FC6A6'],
  st:[['Toca los productos','Cada toque suma uno. Si te equivocas, la ✕ del globo lo quita.'],['Elige cómo te pagan','Efectivo, digital o fiado. En efectivo EMP te calcula el vuelto.'],['Registra y envía','Manda el pedido por WhatsApp o una factura con tu logo.'],['¿Algo fuera de lista?','El botón «$ Libre» cobra un servicio o extra sin crearlo antes.']],
  tip:'Registra la venta en el momento. De noche ya no te acuerdas de todo.',go:'Vender',to:['tab','sell']},
 {id:'caja',cat:'Cobrar',i:'🧾',t:'Tu cierre de caja en 5 minutos',s:'Sabrás cuánto ganaste de verdad cada día.',c:['#0B0F2A','#2A1B6B'],
  st:[['Entra a Stock › Cierre de caja','Verás las ventas del día: efectivo, digital y fiado.'],['Anota tus gastos','Transporte, compras, comida: todo lo que salió hoy.'],['Cuenta el efectivo','Compáralo con lo que EMP calculó que debes tener.'],['Guarda el cierre','Queda en tu historial para revisar cómo vas.']],
  tip:'Si cuadra, duermes tranquilo. Si no, lo descubres el mismo día.',go:'Stock › Cierre de caja',to:['tab','stock']},
 {id:'fiados',cat:'Cobrar',i:'🤝',t:'Cobra fiados sin pena',s:'Cuida a tu cliente y también tu caja.',c:['#C98A00','#8A5A00'],
  st:[['Registra el fiado al vender','Elige «Fiado» y escribe el nombre de tu cliente.'],['Mira el semáforo','Se pone en rojo si los fiados pasan el 40% de tus ventas o hay deudas de más de 30 días.'],['Anota cada abono','Cada pago baja el saldo y queda registrado.'],['Cobra con mensaje listo','El botón «Cobrar» abre WhatsApp con un texto amable.'],['Empieza por los más viejos','Los de más de 30 días son tu prioridad.']],
  tip:'Cobrar rápido y con buen trato mantiene la relación y la caja sanas.',go:'Fiados',to:['tab','fiado']},
 {id:'factura',cat:'Cobrar',i:'📄',t:'Factura sencilla en 1 minuto',s:'Con tu logo y tus datos, lista para WhatsApp.',c:['#2A3FF2','#00A6E6'],
  st:[['Configura tus datos una vez','Más › Facturas › Datos de factura: RUC, dirección y mensaje al pie.'],['Elige tu plantilla','Moderna, Clásica o Minimal. La cambias cuando quieras.'],['Registra y envía','En el pedido toca «Registrar y enviar factura por WhatsApp».'],['Reenvía cuando quieras','Más › Facturas lista tus ventas para crear o reenviar.']],
  tip:'Es un comprobante de venta, no una factura fiscal. Pregunta a tu contador qué necesitas.',go:'Más › Facturas',to:['act','invs']},
 {id:'flyer',cat:'Vender',i:'🎨',t:'Flyer listo en 2 minutos',s:'Para tus estados, Instagram y Facebook.',c:['#E8366D','#FF9A3C'],
  st:[['Elige el producto','Más › Crear flyer y busca por nombre.'],['Escoge diseño y colores','8 plantillas (con maquetas de celular y tablet), 8 paletas y 3 formatos.'],['Ajusta el texto','Título, precio, precio anterior y el texto del botón.'],['¿Sin ideas? Usa la IA','«Crear con IA» arma la pregunta y aplica la respuesta por ti.'],['Comparte o guarda','Sale como imagen, lista para subir a tus redes.']],
  tip:'Formato Estado para WhatsApp y Post 4:5 para Instagram.',go:'Más › Crear flyer',to:['act','flpick']},
 {id:'ia',cat:'Crecer',i:'🤖',t:'5 preguntas que valen oro',s:'Pídele al Asesor IA justo esto.',c:['#6B3BFF','#2A3FF2'],
  st:[['¿Qué publico hoy?','Vender más › Estados de WhatsApp.'],['¿Cómo cobro sin pena?','Cobrar y precios › Cobrar sin pena.'],['¿Cuánto cobrar?','Cobrar y precios › Ayudarme a fijar un precio.'],['¿Qué debo reponer?','Operar mejor › Qué debo reponer o comprar.'],['¿Qué hago este mes?','Crecer › Plan de contenido de 30 días.']],
  tip:'Mientras más detalle le des a la IA, mejor te responde.',go:'Más › Asesor IA',to:['act','ai']},
 {id:'respaldo',cat:'Seguridad',i:'🛟',t:'Respaldo: tu seguro de vida',s:'Tus datos viven en tu celular. Cuídalos.',c:['#0F3D3A','#14766A'],
  st:[['Haz un respaldo cada semana','Más › Respaldo › PDF con fotos.'],['Elige dónde guardarlo','Archivos, Drive o tu chat de WhatsApp «Tú».'],['Guarda dos copias','En lugares distintos, por si falla uno.'],['¿Cambiaste de celular?','Abre EMP › Respaldo › Elegir archivo y selecciona tu PDF.']],
  tip:'Si borras los datos del navegador sin respaldo, se pierde todo.',go:'Más › Respaldo',to:['act','bk']},
 {id:'precios',cat:'Cobrar',i:'💰',t:'Fija precios con ganancia',s:'Un método simple para no regalar tu trabajo.',c:['#C98A00','#7A4E00'],
  st:[['Suma lo que te cuesta','Materiales, empaque y transporte de una unidad.'],['Suma tus gastos','Luz, agua, internet y tu tiempo, repartidos entre lo que vendes.'],['Agrega tu ganancia','Un 30% a 50% sobre el costo es un buen punto de partida.'],['Compara con tu zona','Mira 3 negocios parecidos y no te vendas barato.'],['Prueba y ajusta','Si todo se vende muy rápido, quizá puedes subir el precio.']],
  tip:'Precio = costo total + ganancia. Si dudas, usa Asesor IA › Ayudarme a fijar un precio.',go:'Más › Asesor IA',to:['act','ai']},
 {id:'estados',cat:'Vender',i:'📱',t:'Estados que venden: tu semana',s:'Una idea fácil para cada día.',c:['#25C26A','#0B8F5A'],
  st:[['Lunes','Tu producto estrella con foto y precio.'],['Martes','Cómo se usa o un antes y después.'],['Miércoles','El comentario de un cliente contento.'],['Jueves','Oferta de 24 horas.'],['Viernes','Combo para el fin de semana.'],['Sábado','Detrás de cámaras: cómo lo preparas.'],['Domingo','Gracias y tu horario del lunes.']],
  tip:'Constancia gana: mejor un estado cada día que diez en un solo día.',go:'Más › Crear flyer',to:['act','flpick']},
 {id:'whatsapp',cat:'Vender',i:'💬',t:'Atiende por WhatsApp como pro',s:'Responde rápido y cierra más ventas.',c:['#1FA855','#0F7A3E'],
  st:[['Usa WhatsApp Business','Perfil con logo, horario y descripción.'],['Mensaje de bienvenida y ausencia','Responde aunque estés durmiendo.'],['Respuestas rápidas','Para precio, formas de pago y entrega.'],['Comparte tu catálogo','Catálogo › Compartir arma la lista con precios.'],['Cierra con una pregunta','Termina con «¿Te lo aparto?»']],
  tip:'Asesor IA › Mensajes automáticos de WhatsApp Business te escribe los textos.',go:'Más › Asesor IA',to:['act','ai']},
 {id:'semana',cat:'Crecer',i:'📅',t:'Tu rutina semanal de 15 minutos',s:'Pequeños hábitos, negocio más sano.',c:['#2A3FF2','#6B3BFF'],
  st:[['Lunes: repón','Revisa en Stock lo que está bajo o agotado.'],['Miércoles: cobra','Mira los fiados más viejos y escribe a tus clientes.'],['Viernes: mira cómo vas','Revisa el semáforo y tus cierres de caja.'],['Domingo: respalda y planea','Haz el respaldo y prepara tus estados de la semana.']],
  tip:'La constancia pequeña vale más que un maratón.',go:'Más',to:['tab','more']},
 {id:'instalar',cat:'Empezar',i:'📲',t:'Instala EMP y úsala sin internet',s:'Como una app más en tu pantalla de inicio.',c:['#0B0F2A','#2A3FF2'],
  st:[['Ábrela en tu navegador','Chrome en Android, Safari en iPhone.'],['Android','Menú ⋮ › Instalar app (o el botón «Instalar» dentro de EMP).'],['iPhone','Compartir › Añadir a pantalla de inicio.'],['Úsala desde el icono','Funciona sin internet y se actualiza sola cuando hay conexión.']],
  tip:'Instálala antes de cargar tus datos y usa siempre el icono: ahí están tus datos.',go:'Más › Instalar EMP',to:['tab','more']}];
let GLOGO;async function gLogo(){if(GLOGO===undefined){try{GLOGO=await imgEl(LOGO)}catch(e){GLOGO=null}}return GLOGO}
function paintGuide(x,g,logo){const W=1080,m=56,ink='#12163A',mut='#6A7096';x.textBaseline='alphabetic';x.textAlign='left';
 x.font=FF('800',64);const TL=flines(x,g.t,W-2*m).slice(0,3);x.font=FF('500',34);const SL=flines(x,g.s,W-2*m).slice(0,3);const HH=262+TL.length*76+SL.length*46+40;
 x.fillStyle='#F4F5FC';x.fillRect(0,0,W,9000);
 const gr=x.createLinearGradient(0,0,W,HH);gr.addColorStop(0,g.c[0]);gr.addColorStop(1,g.c[1]);x.fillStyle=gr;x.beginPath();x.moveTo(0,0);x.lineTo(W,0);x.lineTo(W,HH-70);x.quadraticCurveTo(W,HH,W-70,HH);x.lineTo(70,HH);x.quadraticCurveTo(0,HH,0,HH-70);x.closePath();x.fill();
 x.save();x.globalAlpha=.13;x.fillStyle='#fff';x.beginPath();x.arc(W-40,60,230,0,7);x.fill();x.beginPath();x.arc(120,HH-30,150,0,7);x.fill();x.restore();
 x.font='128px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",system-ui,sans-serif';x.fillStyle='#fff';x.fillText(g.i,m,176);
 x.font=FF('800',24);const cl='GUÍA EMP · 1 PÁGINA',cw=x.measureText(cl).width+44;x.fillStyle='rgba(255,255,255,.22)';rr(x,W-m-cw,70,cw,54,27);x.fill();x.fillStyle='#fff';x.textAlign='center';x.fillText(cl,W-m-cw/2,106);x.textAlign='left';
 x.font=FF('800',64);x.fillStyle='#fff';TL.forEach((l,i)=>x.fillText(l,m,262+i*76));x.font=FF('500',34);x.fillStyle='rgba(255,255,255,.88)';SL.forEach((l,i)=>x.fillText(l,m,262+TL.length*76+16+i*46));
 let y=HH+46;
 g.st.forEach((s,i)=>{const tw=W-2*m-28-76-24-28;x.font=FF('700',38);const tl=flines(x,s[0],tw).slice(0,2);x.font=FF('500',31);const dl=flines(x,s[1],tw).slice(0,4),h=Math.max(128,30+tl.length*46+dl.length*40+30);
  x.save();x.shadowColor='rgba(18,22,58,.10)';x.shadowBlur=22;x.shadowOffsetY=8;x.fillStyle='#fff';rr(x,m,y,W-2*m,h,30);x.fill();x.restore();
  const cx=m+28+38,cy=y+h/2,cg=x.createLinearGradient(cx-38,cy-38,cx+38,cy+38);cg.addColorStop(0,g.c[0]);cg.addColorStop(1,g.c[1]);x.fillStyle=cg;x.beginPath();x.arc(cx,cy,38,0,7);x.fill();
  x.fillStyle='#fff';x.font=FF('800',40);x.textAlign='center';x.fillText(String(i+1),cx,cy+14);x.textAlign='left';
  const tx=m+28+76+24;let ty=y+30+34;x.fillStyle=ink;x.font=FF('700',38);tl.forEach(l=>{x.fillText(l,tx,ty);ty+=46});x.fillStyle=mut;x.font=FF('500',31);ty-=4;dl.forEach(l=>{x.fillText(l,tx,ty+6);ty+=40});y+=h+20});
 // tip
 x.font=FF('700',34);const pl=flines(x,g.tip,W-2*m-80).slice(0,4),th=64+pl.length*46+36;y+=14;
 x.save();x.globalAlpha=.12;x.fillStyle=g.c[0];rr(x,m,y,W-2*m,th,30);x.fill();x.restore();x.fillStyle=g.c[0];rr(x,m,y,14,th,7);x.fill();
 x.font=FF('800',26);x.fillText('💡  TIP DE ORO',m+44,y+52);x.fillStyle=ink;x.font=FF('700',34);pl.forEach((l,i)=>x.fillText(l,m+44,y+64+34+i*46));y+=th+44;
 // pie
 x.fillStyle=mut;x.font=FF('700',24);x.fillText('HAZLO EN EMP',m,y+10);x.fillStyle=g.c[0];x.font=FF('800',42);x.fillText(g.go,m,y+62);y+=104;
 x.fillStyle='#E3E6F6';x.fillRect(m,y,W-2*m,3);y+=34;
 if(logo){x.save();rr(x,m,y,84,84,20);x.clip();x.fillStyle='#000';x.fillRect(m,y,84,84);x.drawImage(logo,m,y,84,84);x.restore()}
 x.fillStyle=ink;x.font=FF('800',34);x.fillText('EMP',m+(logo?106:0),y+38);x.fillStyle=mut;x.font=FF('500',26);x.fillText('Empieza · Emprende · Empodérate',m+(logo?106:0),y+76);y+=84+56;return y}
async function guideCanvas(g,sc){const lg=await gLogo(),t=document.createElement('canvas');t.width=1080;t.height=10;const H=paintGuide(t.getContext('2d'),g,lg);t.width=t.height=0;const cv=document.createElement('canvas');cv.width=Math.round(1080*sc);cv.height=Math.round(H*sc);const x=cv.getContext('2d');x.setTransform(sc,0,0,sc,0,0);paintGuide(x,g,lg);return cv}
(()=>{const st=document.createElement('style');st.textContent='.ms{column-count:2;column-gap:12px;margin-top:8px}.ms .gc{display:block;width:100%;break-inside:avoid;margin:0 0 12px;padding:0;border-radius:20px;overflow:hidden;box-shadow:0 4px 18px rgba(18,22,58,.12);background:#fff;transition:.15s}.ms .gc:active{transform:scale(.97)}.ms canvas{display:block;width:100%;height:auto}.gv canvas{display:block;width:100%;height:auto;border-radius:18px;box-shadow:0 4px 18px rgba(18,22,58,.14)}';document.head.appendChild(st)})();
async function gFill(){const box=$('#g_ms');if(!box)return;const c=ui.gcat||'Todas',L=GUIDES.filter(g=>c==='Todas'||g.cat===c);box.innerHTML='';for(const g of L){const b=document.createElement('button');b.className='gc';b.dataset.a='gv';b.dataset.id=g.id;b.setAttribute('aria-label',g.t);b.appendChild(await guideCanvas(g,.5));if(!$('#g_ms'))return;box.appendChild(b)}}
Object.assign(A,{help(b){const w0=b&&b.closest&&b.closest('.sw');if(w0)closeSheet(w0);ui.gcat='Todas';sheet('<h3>Cómo sacarle provecho a EMP</h3><p class="muted" style="margin-top:-6px">'+GUIDES.length+' guías de una página. Toca una para verla, compartirla o abrir esa función en EMP.</p><div class="chips" id="g_chips">'+GCATS.map(c=>'<button class="chip'+(c==='Todas'?' on':'')+'" data-a="gcat" data-c="'+c+'">'+c+'</button>').join('')+'</div><div class="ms" id="g_ms"></div><button class="btn wa" data-a="sup">Escribir a soporte por WhatsApp</button><button class="btn ghost" data-a="sclose">Cerrar</button>','guides');gFill()},
 gcat(b){ui.gcat=b.dataset.c;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));gFill()},
 async gv(b){const g=GUIDES.find(x=>x.id===b.dataset.id);if(!g)return;const L=GUIDES.filter(x=>(ui.gcat||'Todas')==='Todas'||x.cat===ui.gcat),i=L.indexOf(g),pv=L[(i-1+L.length)%L.length],nx=L[(i+1)%L.length];const w=b.closest('.sw');if(w)closeSheet(w);
  sheet('<div class="gv"><div id="gv_c" style="min-height:240px"></div></div><div class="row gap" style="margin-top:12px"><button class="btn ghost sm" data-a="gv" data-id="'+pv.id+'" style="flex:1">‹ Anterior</button><button class="btn ghost sm" data-a="gv" data-id="'+nx.id+'" style="flex:1">Siguiente ›</button></div><button class="btn pri" data-a="gshare" data-id="'+g.id+'">Compartir imagen</button><button class="btn ghost" data-a="ggo" data-id="'+g.id+'">Abrir en EMP: '+esc(g.go)+'</button><button class="btn ghost" data-a="help">Ver todas las guías</button>','gv');
  const cv=await guideCanvas(g,.9),c=$('#gv_c');if(c){c.innerHTML='';c.appendChild(cv)}},
 async gshare(b){const g=GUIDES.find(x=>x.id===b.dataset.id);if(!g)return;toast('Creando imagen…');const cv=await guideCanvas(g,1),bl=await new Promise(r=>cv.toBlob(r,'image/jpeg',.92));cv.width=cv.height=0;if(!bl)return toast('No se pudo crear la imagen');await outFile(new File([bl],'Guia-EMP-'+g.id+'.jpg',{type:'image/jpeg'}),'')},
 ggo(b){const g=GUIDES.find(x=>x.id===b.dataset.id);if(!g)return;const w=b.closest('.sw');if(w)closeSheet(w);if(g.to[0]==='tab')setTab(g.to[1]);else A[g.to[1]]({dataset:{},closest:()=>null})}});
