/* ---------- Fase 8: Asesor IA ampliado (5 áreas, 25 ayudas) ---------- */
const AIG={vender:['Vender más','🛍️'],cobrar:['Cobrar y precios','💵'],crecer:['Crecer','🚀'],operar:['Operar mejor','🧰'],libre:['Libre','💬']};
const AIT={
 estados:['vender','Estados de WhatsApp para vender más','Escribe 3 textos cortos para estados de WhatsApp que me ayuden a vender hoy. Usa mis productos reales con su precio y termina con un llamado a la acción claro.'],
 flyertxt:['vender','Texto para mi flyer o publicación','Escribe 3 opciones de texto para un flyer y para la publicación en redes de este producto: título de máximo 6 palabras, frase de apoyo de máximo 12 palabras, llamado a la acción y 5 hashtags. Tono vendedor pero natural.',{p:1}],
 reel:['vender','Guion de video corto (15 s)','Escribe un guion de video vertical de 15 segundos para mostrar este producto en Reels, TikTok o estados. Dame: gancho de los primeros 3 segundos, 3 escenas fáciles de grabar con celular, texto en pantalla y cierre con llamado a la acción.',{p:1}],
 descr:['vender','Descripción que vende','Escribe 3 descripciones de este producto (una de 1 línea, una de 3 líneas y una para catálogo de WhatsApp). Destaca beneficios reales para el cliente, no solo características.',{p:1}],
 faq:['vender','Respuestas rápidas para WhatsApp','Redacta respuestas listas para copiar a las 8 preguntas más comunes de mis clientes por WhatsApp (precio, disponibilidad, formas de pago, entrega, horarios, cambios, tiempo de preparación y cómo hacer un pedido). Deja entre corchetes lo que yo deba completar.'],
 reactivar:['vender','Recuperar clientes que no vuelven','Redacta 3 mensajes cortos para reactivar clientes que no compran hace más de un mes: uno con cariño, uno con una oferta pequeña y uno con una novedad. Sin sonar desesperado.'],
 resenas:['vender','Pedir reseñas y referidos','Redacta 3 mensajes para pedir a clientes satisfechos que me recomienden o dejen una reseña, con un pequeño incentivo realista. Incluye cuándo es mejor enviarlos.'],
 liquidar:['vender','Liquidar lo que me sobra','Tengo producto que no se ha vendido. Dame 3 ideas de promoción y 3 mensajes cortos para liquidarlo hoy sin perder dinero.'],
 combos:['vender','Ideas de combos y promociones','Propón 3 combos o promociones con mis productos, con precio sugerido y la razón por la que funcionarían.'],
 cobrar:['cobrar','Cobrar sin pena','Redacta 3 mensajes de cobro por WhatsApp (amable, firme y último aviso) para clientes con saldo pendiente. Deja [NOMBRE] y [MONTO] como campos a rellenar.'],
 presupuesto:['cobrar','Explicar un precio al cliente','Redacta un mensaje corto y respetuoso para explicarle a un cliente por qué este producto o servicio cuesta lo que cuesta, con palabras sencillas.',{p:1}],
 precio:['cobrar','Ayudarme a fijar un precio','Ayúdame a calcular el precio de venta de este producto o servicio. Hazme una por una las preguntas que necesites (costo de materiales, tiempo, gastos, ganancia deseada) y al final dame un precio sugerido con su margen.',{p:1,t:'Si ya sabes tus costos, escríbelos aquí'}],
 anticipo:['cobrar','Pedir abono o anticipo','Redacta 3 mensajes para pedir un abono o anticipo antes de preparar un pedido grande, de forma clara y amable, explicando que protege a ambos. Deja [MONTO] y [FECHA] por completar.'],
 analisis:['cobrar','Analizar mi caja y planear mañana','Analiza el resumen de mi caja y dime 3 acciones concretas para mañana.'],
 nuevos:['crecer','Ideas de nuevos productos','Con base en lo que ya vendo y lo que más se mueve, propón 5 productos o servicios nuevos que pueda agregar con poca inversión. Para cada uno: por qué encaja, precio sugerido y primer paso.'],
 calendario:['crecer','Plan de contenido de 30 días','Crea un calendario de 30 días con una idea de publicación por día para redes y estados, usando mis productos. Mezcla: mostrar producto, testimonios, bastidores, ofertas y consejos. Formato: Día – idea – texto corto.'],
 perfil:['crecer','Perfil de WhatsApp Business e Instagram','Escribe 3 opciones de descripción corta para el perfil de mi negocio (WhatsApp Business e Instagram), una frase de presentación y un mensaje de bienvenida.'],
 temporada:['crecer','Campaña para la próxima fecha especial','Según la fecha de hoy y mi país, identifica la próxima fecha comercial importante y arma una mini campaña de 5 días con mis productos: ofertas, mensajes de WhatsApp y textos para estados.'],
 alianzas:['crecer','Alianzas con otros negocios','Propón 5 ideas de alianzas o colaboraciones con negocios cercanos que no compiten conmigo, y redacta el mensaje para proponerlas.'],
 reposicion:['operar','Qué debo reponer o comprar','Con mi stock y mis ventas recientes, dime qué conviene reponer primero, qué no vale la pena y cuántas unidades aproximadas, explicando el criterio.'],
 reclamo:['operar','Responder un reclamo difícil','Ayúdame a responder a un cliente molesto. Redacta 2 respuestas (una firme y una conciliadora), con empatía, sin culpar y proponiendo una solución concreta.',{t:'Cuéntame qué pasó y qué te dijo el cliente'}],
 politicas:['operar','Mis reglas de cambios, entregas y pagos','Redacta unas reglas simples y amables para mi negocio: cambios y devoluciones, tiempos de entrega, formas de pago y abonos. En lista corta, lista para enviar a clientes.'],
 bienvenida:['operar','Mensajes automáticos de WhatsApp Business','Redacta el mensaje de bienvenida, el de ausencia (fuera de horario) y 3 respuestas rápidas para WhatsApp Business. Deja [HORARIO] por completar.'],
 plandia:['operar','Mis prioridades de hoy','Con mi situación de hoy, dame una lista de máximo 5 prioridades ordenadas para vender, cobrar y atender mejor, con una frase de por qué cada una.'],
 libre:['libre','Pregúntale lo que quieras','Responde mi pregunta como asesor de negocios para microemprendedores. Si necesitas más datos, hazme hasta 3 preguntas antes.',{t:'Escribe tu pregunta o lo que necesitas'}]};
const tn=n=>String(n).length>28?String(n).slice(0,27)+'…':n;
function aiData(){const P=db.products,now=Date.now(),D30=now-30*864e5,S=db.sales.filter(s=>s.ts>=D30),cn=(COUNTRIES.find(x=>x[1]===db.cfg.cc)||[])[0]||'';
 let t='Mi negocio: "'+biz()+'"'+(cn?' ('+cn+')':'')+', moneda '+db.cfg.cur+'. Vendo por WhatsApp. Fecha de hoy: '+new Date().toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'.\n';
 if(P.length)t+='Mis productos y servicios:\n'+P.slice(0,8).map(p=>'- '+tn(p.name)+': '+ptxt(p)+(p.type==='p'?' (quedan '+p.stock+')':' ('+kindLabel(p).toLowerCase()+')')).join('\n')+(P.length>8?'\n(y '+(P.length-8)+' más)':'')+'\n';
 const low=P.filter(p=>p.type==='p'&&p.stock>0&&p.stock<=3).map(p=>p.name),zero=P.filter(p=>p.type==='p'&&p.stock<=0&&!p.ex).map(p=>p.name);if(low.length)t+='Stock bajo: '+low.slice(0,4).map(tn).join(', ')+'.\n';if(zero.length)t+='Agotados: '+zero.slice(0,4).map(tn).join(', ')+'.\n';
 if(S.length){const tot=S.reduce((a,s)=>a+s.total,0),u={};S.forEach(s=>s.items.forEach(i=>{u[i.name]=(u[i.name]||0)+i.qty}));const top=Object.entries(u).sort((a,b)=>b[1]-a[1]).slice(0,4).map(e=>tn(e[0])+' ('+e[1]+')');t+='Últimos 30 días: '+S.length+' ventas por '+money(tot)+', ticket promedio '+money(r2(tot/S.length))+'. Lo que más vendo: '+top.join(', ')+'.\n';
  const sold=new Set();S.forEach(s=>s.items.forEach(i=>sold.add(i.id)));const still=P.filter(p=>!p.ex&&!sold.has(p.id)).map(p=>p.name);if(still.length&&P.length>1)t+='Sin ventas en 30 días: '+still.slice(0,4).map(tn).join(', ')+'.\n'}
 const c=cajaNow();if(c.n)t+='Hoy llevo '+c.n+' ventas por '+money(c.sales)+'.\n';else if(db.closes[0])t+='Mi último cierre: '+db.closes[0].n+' ventas por '+money(db.closes[0].sales)+'.\n';
 const pe=db.fiados.filter(f=>!f.done);if(pe.length){const old=pe.filter(f=>now-f.ts>30*864e5).length;t+='Tengo '+pe.length+' clientes con saldo pendiente por '+money(pendingTotal())+(old?' ('+old+' con más de 30 días)':'')+'.\n'}
 return t.slice(0,1300)}
function aiPrompt(){const a=ui.ai,k=AIT[a.k]||AIT.estados,o=k[3]||{};let t='Actúa como asesor de ventas para microemprendedores de Latinoamérica. Responde en español neutro, breve y práctico, listo para copiar y pegar en WhatsApp. No inventes datos que no te di.\n\n'+aiData();
 if(o.p){const p=prod(a.pid)||db.products[0];if(p)t+='\nProducto o servicio de esta tarea: '+p.name+' a '+ptxt(p)+(p.desc?' ('+String(p.desc).slice(0,300)+')':'')+(p.type==='p'?', quedan '+p.stock:'')+'.\n'}
 if((a.txt||'').trim())t+='\nDetalle que te doy: '+a.txt.trim().slice(0,600)+'\n';
 return t+'\nTarea: '+k[2]}
function aiHTML(){const a=ui.ai,k=AIT[a.k]||AIT.estados,o=k[3]||{},g=k[0];
 return'<h3>Asesor IA</h3><p class="muted" style="margin-top:-6px">Elige qué necesitas. EMP arma la pregunta con tus datos reales (sin teléfonos ni nombres de clientes) y la abres en tu IA favorita.</p>'
 +'<div class="flt" style="margin-bottom:0">'+Object.keys(AIG).map(x=>'<button class="chip'+(g===x?' on':'')+'" data-a="aig" data-g="'+x+'" style="line-height:1.2;white-space:nowrap;margin-right:6px">'+AIG[x][1]+' '+AIG[x][0]+'</button>').join('')+'</div>'
 +Object.keys(AIT).filter(x=>AIT[x][0]===g).map(x=>'<button class="btn '+(a.k===x?'pri':'ghost')+'" style="margin-top:6px;justify-content:flex-start;text-align:left" data-a="aik" data-k="'+x+'">'+AIT[x][1]+'</button>').join('')
 +(o.p&&db.products.length?'<span class="lb">¿Sobre cuál producto o servicio?</span><select id="ai_p">'+db.products.map(p=>'<option value="'+p.id+'"'+((a.pid||db.products[0].id)===p.id?' selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select>':'')
 +'<span class="lb">'+(o.t?esc(o.t):'Algo más que la IA deba saber (opcional)')+'</span><textarea id="ai_t" rows="2" maxlength="600" placeholder="'+(o.t?'':'Ej. mi público son mamás jóvenes')+'">'+esc(a.txt||'')+'</textarea>'
 +'<span class="lb">Tu pregunta lista</span><pre class="msg" id="ai_pre">'+esc(aiPrompt())+'</pre><button class="btn pri" data-a="aigo" data-t="chatgpt">Abrir en ChatGPT</button><button class="btn ghost" data-a="aigo" data-t="claude">Abrir en Claude</button><button class="btn ghost" data-a="aigo" data-t="gemini">Copiar y abrir Gemini</button><button class="btn ghost" data-a="aigo" data-t="meta">Copiar y abrir Meta AI</button><button class="btn ghost" data-a="aigo" data-t="copy">Solo copiar</button>'}
function aiRe(){const w=sheetEl('ai');if(!w)return;const sh=w.querySelector('.sh'),y=sh.scrollTop;sh.innerHTML=aiHTML();sh.scrollTop=y}
Object.assign(A,{ai(){ui.ai={k:'estados',pid:db.products[0]?db.products[0].id:'',txt:''};sheet(aiHTML(),'ai')},
 aig(b){const g=b.dataset.g;ui.ai.k=Object.keys(AIT).find(x=>AIT[x][0]===g);ui.ai.txt='';aiRe()},
 aik(b){ui.ai.k=b.dataset.k;ui.ai.txt='';aiRe()},
 aigo(b){const p=aiPrompt(),t=b.dataset.t,q=encodeURIComponent(p);
  if(t==='chatgpt'){if(p.length<1800)openUrl('https://chatgpt.com/?q='+q);else{copy(p);openUrl('https://chatgpt.com/');toast('Pregunta copiada: pégala en ChatGPT')}}
  else if(t==='claude'){if(p.length<1800)openUrl('https://claude.ai/new?q='+q);else{copy(p);openUrl('https://claude.ai/new');toast('Pregunta copiada: pégala en Claude')}}
  else if(t==='gemini'){copy(p);openUrl('https://gemini.google.com/app')}else if(t==='meta'){copy(p);openUrl('https://www.meta.ai/')}else copy(p)}});
document.addEventListener('input',e=>{if(e.target.id==='ai_t'&&ui.ai){ui.ai.txt=e.target.value;const p=$('#ai_pre');if(p)p.textContent=aiPrompt()}});
