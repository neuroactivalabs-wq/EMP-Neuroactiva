/* ---------- Fase 10: tipos (físico, servicio, digital, otro) y modalidad de precio ---------- */
const BILL={u:['Pago único',''],v:['Acceso vitalicio',' · vitalicio'],m:['Pago mensual','/mes']};
const billOf=p=>BILL[p&&p.bill]?p.bill:'u';
const kindOf=p=>p.kind||(p.type==='p'?'p':'s');
const kindLabel=p=>{const k=kindOf(p);return k==='o'?(p.tl||'Otro'):k==='p'?'Producto':k==='s'?'Servicio':'Digital'};
const ptxt=p=>money(p.price)+BILL[billOf(p)][1];
const ptxtF=p=>money(p.price)+(billOf(p)==='m'?'/mes':billOf(p)==='v'?' vitalicio':'');
const iname=i=>i.name+(i.b==='m'?' (mensual)':i.b==='v'?' (acceso vitalicio)':'');
const pbillSeg=cur=>'<span class="lb">Modalidad de pago</span><div class="seg" id="p_bl">'+['u','v','m'].map(k=>'<button data-a="pbill" data-v="'+k+'" class="'+(k===cur?'on':'')+'">'+BILL[k][0]+'</button>').join('')+'</div>';
const ptypeSeg=cur=>'<span class="lb">Tipo</span><div class="seg" id="p_ty">'+[['p','Físico'],['s','Servicio'],['d','Digital'],['o','Otro']].map(a=>'<button data-a="ptype" data-v="'+a[0]+'" class="'+(a[0]===cur?'on':'')+'">'+a[1]+'</button>').join('')+'</div>';
Object.assign(A,{ptype(b){ui.ptype=b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));ui.pstock=ui.ptype==='p';const ck=$('#p_stk');if(ck)ck.checked=ui.pstock;$('#p_sw').classList.toggle('hide',!ui.pstock);$('#p_tlw').classList.toggle('hide',ui.ptype!=='o');const h=$('#p_th');if(h)h.textContent={p:'Producto físico.',s:'Servicio o encargo.',d:'Producto digital: curso, plantilla, archivo, acceso…',o:'Escribe tú mismo qué tipo es.'}[ui.ptype]},
 pbill(b){ui.pbill=b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}});

document.addEventListener('change',e=>{if(e.target&&e.target.id==='p_stk'){ui.pstock=e.target.checked;$('#p_sw').classList.toggle('hide',!ui.pstock)}});
