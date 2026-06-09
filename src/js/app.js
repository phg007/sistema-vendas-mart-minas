// ══════════════════════════════════
// DATA
// ══════════════════════════════════
const PRODS=[
  {sku:'ARR-TIO-5KG',nm:'Arroz Tio João 5kg',pr:24.90,un:'pct',cat:'Alimentos',stk:340,min:100,giro:220},
  {sku:'ARR-CAM-5KG',nm:'Arroz Camil 5kg',pr:26.90,un:'pct',cat:'Alimentos',stk:120,min:80,giro:100},
  {sku:'FEI-CHI-1KG',nm:'Feijão Carioca 1kg',pr:7.80,un:'pct',cat:'Alimentos',stk:280,min:80,giro:160},
  {sku:'OLE-SOY-900',nm:'Óleo Soya 900ml',pr:7.49,un:'un',cat:'Alimentos',stk:310,min:80,giro:170},
  {sku:'ACU-UNI-5KG',nm:'Açúcar União 5kg',pr:21.90,un:'pct',cat:'Alimentos',stk:260,min:70,giro:140},
  {sku:'CAF-PIL-500',nm:'Café Pilão 500g',pr:19.90,un:'pct',cat:'Alimentos',stk:195,min:60,giro:130},
  {sku:'CAF-MEL-500',nm:'Café Melitta 500g',pr:17.90,un:'pct',cat:'Alimentos',stk:85,min:40,giro:70},
  {sku:'MAL-LAV-1KG',nm:'Macarrão Lavínia 1kg',pr:4.99,un:'pct',cat:'Alimentos',stk:380,min:80,giro:190},
  {sku:'DET-YPE-500',nm:'Detergente Ypê 500ml',pr:2.49,un:'un',cat:'Limpeza',stk:12,min:50,giro:180},
  {sku:'DET-LIX-500',nm:'Detergente Limpex 500ml',pr:1.89,un:'un',cat:'Limpeza',stk:220,min:50,giro:150},
  {sku:'AMA-COM-2L',nm:'Amaciante Comfort 2L',pr:12.50,un:'un',cat:'Limpeza',stk:15,min:40,giro:95},
  {sku:'AMA-INV-2L',nm:'Amaciante Invicto 2L',pr:9.90,un:'un',cat:'Limpeza',stk:180,min:40,giro:80},
  {sku:'SAB-OMO-1KG',nm:'Sabão OMO 1kg',pr:18.90,un:'cx',cat:'Limpeza',stk:88,min:30,giro:75},
  {sku:'DES-SOL-500',nm:'Desinfetante Pinho Sol 500ml',pr:6.90,un:'un',cat:'Limpeza',stk:160,min:50,giro:100},
  {sku:'PAP-SAN-12',nm:'Papel Higiênico Neve 12un',pr:16.90,un:'pct',cat:'Higiene',stk:420,min:100,giro:200},
  {sku:'SHA-SUN-400',nm:'Shampoo Seda 400ml',pr:11.90,un:'un',cat:'Higiene',stk:95,min:30,giro:60},
  {sku:'SAB-LUX-90',nm:'Sabonete Lux 90g',pr:2.20,un:'un',cat:'Higiene',stk:450,min:100,giro:250},
  {sku:'CRE-COL-90',nm:'Creme Dental Colgate 90g',pr:3.90,un:'un',cat:'Higiene',stk:320,min:80,giro:180},
  {sku:'ALV-AXE-150',nm:'Desodorante Axe 150ml',pr:13.90,un:'un',cat:'Higiene',stk:55,min:20,giro:40},
];

let CLIENTS=[
  {id:1,nm:'Supermercado Central Ltda.',doc:'12.345.678/0001-90',cv:'A',ld:2,tk:4800,tot:48,seg:'Supermercado',tip:'Alta demanda de limpeza. Combo detergente e desinfetante tem ótima aceitação.',inativo:false,cred:15000,addr:'Av. Afonso Pena, 1234 — Centro, BH',tel:'(31) 3333-4444',obs:''},
  {id:2,nm:'Mercado Bom Preço',doc:'98.765.432/0001-11',cv:'A',ld:32,tk:3200,tot:31,seg:'Supermercado',tip:'32 dias sem pedido. Risco elevado de perda. Contato urgente.',inativo:true,cred:10000,addr:'Rua da Bahia, 567 — Lourdes, BH',tel:'(31) 3222-5555',obs:''},
  {id:3,nm:'Distribuidora Noronha',doc:'55.432.100/0001-77',cv:'B',ld:7,tk:2100,tot:22,seg:'Distribuição',tip:'Potencial de upsell na categoria higiene pessoal.',inativo:false,cred:8000,addr:'BR-040, km 12 — Contagem, MG',tel:'(31) 3444-6666',obs:''},
  {id:4,nm:'Atacadão do Povo',doc:'33.211.000/0001-44',cv:'A',ld:5,tk:6400,tot:64,seg:'Atacado',tip:'Maior cliente da carteira. Garantir disponibilidade de arroz e óleo.',inativo:false,cred:25000,addr:'Av. Cristiano Machado, 890 — Nordeste, BH',tel:'(31) 3555-7777',obs:''},
  {id:5,nm:'Mercearia São João',doc:'11.223.344/0001-55',cv:'C',ld:14,tk:780,tot:9,seg:'Mercearia',tip:'Ticket baixo. Kit combo higiene e limpeza pode dobrar o pedido.',inativo:false,cred:2000,addr:'Rua Itambé, 23 — Santa Efigênia, BH',tel:'(31) 3111-2222',obs:''},
  {id:6,nm:'Empório Gourmet BH',doc:'77.889.900/0001-22',cv:'B',ld:9,tk:1900,tot:18,seg:'Varejo Premium',tip:'Perfil gourmet. Introduzir linha de cafés especiais.',inativo:false,cred:6000,addr:'Rua Sergipe, 1100 — Savassi, BH',tel:'(31) 3666-8888',obs:''},
  {id:7,nm:'Padaria Pão e Arte',doc:'44.556.677/0001-33',cv:'B',ld:21,tk:1400,tot:14,seg:'Padaria',tip:'21 dias sem pedido. Oferta de açúcar e farinha para reativação.',inativo:true,cred:4000,addr:'Rua Grão Mogol, 45 — Buritis, BH',tel:'(31) 3777-9999',obs:''},
  {id:8,nm:'Minimercado Família',doc:'66.778.899/0001-44',cv:'C',ld:6,tk:650,tot:12,seg:'Mercearia',tip:'Cliente fiel com ticket baixo. Apresentar kits econômicos de limpeza.',inativo:false,cred:1500,addr:'Av. Vilarinho, 322 — Venda Nova, BH',tel:'(31) 3888-1111',obs:''},
  {id:9,nm:'Supermercado Bairro Novo',doc:'22.334.455/0001-66',cv:'A',ld:3,tk:5200,tot:39,seg:'Supermercado',tip:'Crescimento consistente. Apresentar linha de higiene pessoal.',inativo:false,cred:18000,addr:'Av. Pedro II, 550 — Santa Amélia, BH',tel:'(31) 3999-2222',obs:''},
  {id:10,nm:'Restaurante Sabor Minas',doc:'99.112.233/0001-77',cv:'C',ld:11,tk:920,tot:8,seg:'Restaurante',tip:'Pedidos sazonais. Movimento maior no final do mês.',inativo:false,cred:3000,addr:'Rua Guajajaras, 200 — Centro, BH',tel:'(31) 3000-3333',obs:''},
  {id:11,nm:'Mercearia do Zé',doc:'77.665.554/0001-88',cv:'C',ld:25,tk:520,tot:6,seg:'Mercearia',tip:'25 dias sem comprar. Oferecer condição especial de pagamento.',inativo:true,cred:1200,addr:'Rua Espírito Santo, 88 — Floresta, BH',tel:'(31) 3123-4567',obs:''},
  {id:12,nm:'Bar e Lanchonete Mineiro',doc:'33.445.566/0001-99',cv:'C',ld:18,tk:680,tot:5,seg:'Bar',tip:'18 dias sem pedido. Potencial em bebidas e snacks.',inativo:false,cred:1000,addr:'Av. Amazonas, 234 — Centro, BH',tel:'(31) 3234-5678',obs:''},
];

let ORDERS=[
  {id:'MM-2847',cid:1,cl:'Supermercado Central Ltda.',items:[{sku:'ARR-TIO-5KG',qty:30},{sku:'FEI-CHI-1KG',qty:25},{sku:'OLE-SOY-900',qty:20},{sku:'SAB-OMO-1KG',qty:15}],val:4820,pay:'28 dias',del:'2–3 dias úteis',st:'con',dt:'Hoje',disc:5,obs:'Entregar pela manhã'},
  {id:'MM-2846',cid:4,cl:'Atacadão do Povo',items:[{sku:'ARR-TIO-5KG',qty:80},{sku:'OLE-SOY-900',qty:60},{sku:'FEI-CHI-1KG',qty:50}],val:9640,pay:'30/60 dias',del:'1 dia útil',st:'del',dt:'Ontem',disc:8,obs:''},
  {id:'MM-2845',cid:3,cl:'Distribuidora Noronha',items:[{sku:'DET-YPE-500',qty:100},{sku:'AMA-INV-2L',qty:30}],val:2100,pay:'14 dias',del:'2–3 dias úteis',st:'pen',dt:'29/03',disc:3,obs:''},
  {id:'MM-2844',cid:5,cl:'Mercearia São João',items:[{sku:'ARR-TIO-5KG',qty:10},{sku:'FEI-CHI-1KG',qty:8}],val:780,pay:'À vista',del:'1 dia útil',st:'del',dt:'28/03',disc:0,obs:''},
  {id:'MM-2843',cid:6,cl:'Empório Gourmet BH',items:[{sku:'CAF-PIL-500',qty:20},{sku:'ACU-UNI-5KG',qty:10}],val:1920,pay:'7 dias',del:'2–3 dias úteis',st:'can',dt:'27/03',disc:0,obs:'Cancelado pelo cliente'},
  {id:'MM-2842',cid:9,cl:'Supermercado Bairro Novo',items:[{sku:'ARR-TIO-5KG',qty:40},{sku:'OLE-SOY-900',qty:35}],val:5200,pay:'28 dias',del:'1 dia útil',st:'del',dt:'25/03',disc:5,obs:''},
];

let ROTA=[
  {cid:1,time:'09:00',goal:'Renovar pedido mensal — foco em limpeza',done:true,ord:'MM-2847'},
  {cid:4,time:'10:30',goal:'Apresentar promoção arroz, feijão e óleo',done:false,ord:null},
  {cid:2,time:'13:00',goal:'Reativar cliente — 32 dias sem pedido',done:false,ord:null},
  {cid:7,time:'15:00',goal:'Reativar com oferta de açúcar e farinha',done:false,ord:null},
  {cid:3,time:'16:30',goal:'Introduzir linha de higiene pessoal',done:false,ord:null},
];

let AGENDA=[
  {time:'09:00',cl:'Atacadão do Povo',type:'Visita',note:'Renovação mensal — verificar estoque de arroz',done:true},
  {time:'10:30',cl:'Supermercado Central',type:'Entrega confirmada',note:'Pedido MM-2847',done:false},
  {time:'13:00',cl:'Mercado Bom Preço',type:'Visita urgente',note:'Cliente em risco de churn — reativar com prioridade',done:false},
  {time:'15:00',cl:'Distribuidora Noronha',type:'Follow-up',note:'Confirmar pagamento 14 dias',done:false},
];

let RECV=[
  {cl:'Atacadão do Povo',due:'05/04',val:9640,st:'con',ord:'MM-2846'},
  {cl:'Supermercado Central',due:'28/04',val:4820,st:'pen',ord:'MM-2847'},
  {cl:'Supermercado Bairro Novo',due:'28/04',val:5200,st:'pen',ord:'MM-2842'},
  {cl:'Distribuidora Noronha',due:'14/04',val:2100,st:'con',ord:'MM-2845'},
  {cl:'Padaria Pão e Arte',due:'24/03',val:1400,st:'can',ord:'MM-2840'},
];

const CHART=[{l:'Out',v:620},{l:'Nov',v:710},{l:'Dez',v:860},{l:'Jan',v:640},{l:'Fev',v:740},{l:'Mar',v:790},{l:'Abr',v:847}];

let PROFILE={nm:'Gustavo Costa',email:'gustavocostadata@gmail.com',tel:'(31) 9 9199-8442',meta:785000,comm:2.5,region:'BH / Grande BH',fat:847320};

const NOTIFS=[
  {bg:'var(--amb-l)',ttl:'Estoque crítico — Detergente Ypê 500ml',sb:'12 unidades restantes',tm:'Agora',fn:()=>toast('Verificar estoque do Detergente Ypê')},
  {bg:'var(--grn-l)',ttl:'Pedido MM-2847 confirmado',sb:'Supermercado Central — R$ 4.820',tm:'15 min',fn:()=>openOrdDtl('MM-2847')},
  {bg:'var(--red-l)',ttl:'3 clientes inativos com mais de 30 dias',sb:'Requerem contato imediato',tm:'1h',fn:()=>go('inativos')},
  {bg:'var(--grn-l)',ttl:'Meta de abril — 108% atingida',sb:'Bônus de comissão desbloqueado',tm:'Hoje',fn:()=>go('metas')},
];

// State
let OI=[],selCid=1,disc=0,ordFilter='',clF={q:'',cv:''},inatF='',chatHist=[];
let inatObs={};

const SLBL={pen:'Pendente',con:'Confirmado',pro:'Em preparo',del:'Faturado',can:'Cancelado'};
const SCLS={pen:'b-pen',con:'b-con',pro:'b-pro',del:'b-del',can:'b-can'};
const PAYLBL={av:'À vista (+2%)',av2:'À vista','7d':'7 dias','14d':'14 dias','28d':'28 dias','3060':'30/60 dias',boleto:'Boleto 30 dias'};

// ══════════════════════════════════
// NAVIGATION
// ══════════════════════════════════
function go(pid,el){
  document.querySelectorAll('.pg').forEach(p=>p.classList.remove('on'));
  document.querySelectorAll('.nv').forEach(n=>n.classList.remove('on'));
  const pg=document.getElementById('pg-'+pid);if(pg)pg.classList.add('on');
  if(el)el.classList.add('on');
  else{const n=document.querySelector(`[data-pg="${pid}"]`);if(n)n.classList.add('on');}
  closeNotif();
  ({dashboard:rDash,pedidos:()=>{rOrdList();setTimeout(()=>{rObCl();loadAIRecs();rOI();},40);},clientes:rClients,inativos:rInat,rotas:rRotas,financeiro:rFin,analise:rAnalise,ia:rIA,agenda:rAgenda,metas:rMetas,perfil:rPerfil}[pid]||function(){})();
}

// ══════════════════════════════════
// DASHBOARD
// ══════════════════════════════════
function rDash(){
  const now=new Date(),h=now.getHours();
  document.getElementById('tb-date-el').textContent=now.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  document.getElementById('d-greeting').textContent=(h<12?'Bom dia':h<18?'Boa tarde':'Boa noite')+`, ${PROFILE.nm.split(' ')[0]}`;
  const inat=CLIENTS.filter(c=>c.ld>=15),pct=Math.round((PROFILE.fat/PROFILE.meta)*100);
  document.getElementById('d-sub').textContent=`${inat.length} clientes inativos aguardam contato — Meta ${pct}% atingida`;
  document.getElementById('d-kpis').innerHTML=`
    <div class="kpi ac-g" onclick="go('analise')"><div class="kpi-top"><div class="kpi-ico ki-g"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="var(--grn)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><span class="kpi-badge kb-up">+ 12,4%</span></div><div class="kpi-val">R$ ${(PROFILE.fat/1000).toFixed(0)}k</div><div class="kpi-lbl">Faturamento do Mês</div><div class="kpi-meta">Meta: ${pct}% atingida</div></div>
    <div class="kpi ac-b" onclick="go('pedidos')"><div class="kpi-top"><div class="kpi-ico ki-b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="var(--blu)" stroke-width="1.8"/><rect x="9" y="3" width="6" height="4" rx="1" stroke="var(--blu)" stroke-width="1.8"/><path d="M9 12h6M9 16h4" stroke="var(--blu)" stroke-width="1.8" stroke-linecap="round"/></svg></div><span class="kpi-badge kb-up">+ 8%</span></div><div class="kpi-val">${ORDERS.length}</div><div class="kpi-lbl">Pedidos no Mês</div><div class="kpi-meta">${ORDERS.filter(o=>o.st==='pen').length} pendentes de confirmação</div></div>
    <div class="kpi ac-g" onclick="go('clientes')"><div class="kpi-top"><div class="kpi-ico ki-g"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="4" stroke="var(--grn)" stroke-width="1.8"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke="var(--grn)" stroke-width="1.8" stroke-linecap="round"/><path d="M16 3.13a4 4 0 010 7.75" stroke="var(--grn)" stroke-width="1.8" stroke-linecap="round"/><path d="M21 21v-2a4 4 0 00-3-3.87" stroke="var(--grn)" stroke-width="1.8" stroke-linecap="round"/></svg></div><span class="kpi-badge kb-up">+ ${ORDERS.filter(o=>o.st!=='can').map(o=>o.cid).filter((v,i,a)=>a.indexOf(v)===i).length} ativos</span></div><div class="kpi-val">${ORDERS.filter(o=>o.st!=='can').map(o=>o.cid).filter((v,i,a)=>a.indexOf(v)===i).length}</div><div class="kpi-lbl">Clientes Atendidos</div><div class="kpi-meta">De ${CLIENTS.length} na carteira este mês</div></div>
    <div class="kpi ac-a" onclick="go('analise')"><div class="kpi-top"><div class="kpi-ico ki-a"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="var(--amb)" stroke-width="1.8"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" stroke="var(--amb)" stroke-width="1.8" stroke-linecap="round"/></svg></div><span class="kpi-badge kb-up">${PRODS.length} SKUs</span></div><div class="kpi-val">${ORDERS.filter(o=>o.st!=='can').reduce((s,o)=>s+o.items.reduce((a,i)=>a+i.qty,0),0)}</div><div class="kpi-lbl">Mix de Itens Vendidos</div><div class="kpi-meta">${[...new Set(ORDERS.filter(o=>o.st!=='can').flatMap(o=>o.items.map(i=>i.sku)))].length} SKUs distintos no mês</div></div>`;
  const maxV=Math.max(...CHART.map(d=>d.v));
  document.getElementById('d-chart').innerHTML=CHART.map((d,i)=>{const h2=Math.round((d.v/maxV)*116),last=i===CHART.length-1;return`<div class="bc-wrap"><div class="bc-bar" style="height:${h2}px;background:${last?'var(--grn)':'var(--brd)'}"><div class="bc-tip">R$ ${d.v}k</div></div><div class="bc-lbl">${d.l}</div></div>`;}).join('');
  const top=[{nm:'Arroz Tio João 5kg',cat:'Alimentos',val:'R$ 8.463',p:100},{nm:'Papel Higiênico Neve',cat:'Higiene',val:'R$ 6.780',p:80},{nm:'Feijão Carioca 1kg',cat:'Alimentos',val:'R$ 4.992',p:59},{nm:'Óleo Soya 900ml',cat:'Alimentos',val:'R$ 3.890',p:46},{nm:'Café Pilão 500g',cat:'Alimentos',val:'R$ 2.587',p:30}];
  document.getElementById('d-top-prods').innerHTML=top.map((t,i)=>`<div class="mr-item"><div class="mr-rank${i<2?' gold':''}">${i+1}</div><div class="mr-info"><div class="mr-nm">${t.nm}</div><div class="mr-cat">${t.cat}</div></div><div class="mr-bar"><div class="mr-bt"><div class="mr-bf" style="width:${t.p}%"></div></div></div><div class="mr-val">${t.val}</div></div>`).join('');
  rOrdsTable('d-orders',ORDERS.slice(0,5));
  const topInat=CLIENTS.filter(c=>c.ld>=15).sort((a,b)=>b.ld-a.ld).slice(0,4);
  document.getElementById('d-inativos').innerHTML=topInat.map(c=>{
    const col=c.ld>=30?'var(--red)':c.ld>=20?'var(--amb)':'var(--slate)';
    return`<div style="display:flex;align-items:center;gap:10px;padding:11px 16px;border-bottom:1px solid var(--brd);cursor:pointer;transition:background .1s" onclick="go('inativos')" onmouseenter="this.style.background='var(--grn-xl)'" onmouseleave="this.style.background=''">
      <div style="width:38px;height:38px;border-radius:9px;background:var(--bg);border:1px solid var(--brd);display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="var(--slate)" stroke-width="1.6"/><path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" stroke="var(--slate)" stroke-width="1.6" stroke-linecap="round"/></svg></div>
      <div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.nm}</div><div style="font-size:11px;color:var(--slate)">${c.seg} — Curva ${c.cv}</div></div>
      <div style="text-align:right;flex-shrink:0"><div style="font-size:13px;font-weight:800;color:${col}">${c.ld}d</div><div style="font-size:10px;color:var(--muted)">sem pedido</div></div>
    </div>`;
  }).join('')||'<div class="empty" style="padding:22px 16px"><div class="empty-ic"><svg width="28" height="28" fill="none" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="var(--grn)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="empty-tx">Nenhum inativo no momento</div></div>';
  updateSB();
  const bp=document.getElementById('bdg-ped');if(bp)bp.textContent=ORDERS.filter(o=>o.st==='pen').length;
  const bi=document.getElementById('bdg-inat');if(bi)bi.textContent=CLIENTS.filter(c=>c.ld>=15).length;
}

function updateSB(){
  const pct=Math.min(100,Math.round((PROFILE.fat/PROFILE.meta)*100));
  const sv=document.getElementById('sb-val');if(sv)sv.textContent=`R$ ${(PROFILE.fat/1000).toFixed(0)}k / R$ ${(PROFILE.meta/1000).toFixed(0)}k`;
  const sf=document.getElementById('sb-fill');if(sf)sf.style.width=pct+'%';
  const sp=document.getElementById('sb-pct');if(sp)sp.textContent=pct+'% da meta';
  const hn=document.getElementById('hdr-nm');if(hn)hn.textContent=PROFILE.nm;
  const ha=document.getElementById('hdr-av');if(ha)ha.textContent=PROFILE.nm[0];
}

// ══════════════════════════════════
// ORDER BUILDER
// ══════════════════════════════════
function startOrder(){go('pedidos');setTimeout(()=>{const t=document.querySelector('#pg-pedidos .tab-btn');ptab('novo',t);},60);}

function ptab(nm,el){
  ['novo','lista','ia'].forEach(n=>{const t=document.getElementById('tab-'+n);if(t)t.style.display='none';});
  const pg=document.getElementById('pg-pedidos');
  if(pg)pg.querySelectorAll('.tab-btn').forEach(t=>t.classList.remove('on'));
  const t=document.getElementById('tab-'+nm);if(t)t.style.display='block';
  if(el)el.classList.add('on');
  else if(pg){const tabs=pg.querySelectorAll('.tab-btn');const idx={novo:0,lista:1,ia:2}[nm];if(tabs[idx])tabs[idx].classList.add('on');}
  if(nm==='lista')rOrdList();
  if(nm==='novo')setTimeout(()=>{rObCl();loadAIRecs();rOI();},40);
  if(nm==='ia')iaReset();
}

// ══════════════════════════════════════
// IA IMPORT — STATE
// ══════════════════════════════════════
let iaState={
  file:null,fileType:null,fileB64:null,
  rawText:'',
  step:'idle', // idle | analyzing | ask_client | ask_items | ask_qty | ask_pay | done
  parsedItems:[],   // [{name,sku,qty,matched}]
  answers:{client:null,pay:null},
  queueIdx:0,       // which parsedItem we're confirming qty for
};

function iaReset(){
  iaState={file:null,fileType:null,fileB64:null,rawText:'',step:'idle',parsedItems:[],answers:{client:null,pay:null},queueIdx:0};
  iaClearFile();
  const ti=document.getElementById('ia-text-input');if(ti)ti.value='';
  const msgs=document.getElementById('ia-chat-msgs');
  if(msgs)msgs.innerHTML=`<div class="ia-bot-msg"><div class="ia-bot-bbl">Olá! Envie a cotação do cliente — pode ser um arquivo PDF, Excel, foto ou texto. Vou analisar e fazer apenas as perguntas necessárias para montar o pedido.</div></div>`;
  const ir=document.getElementById('ia-chat-input-row');if(ir)ir.style.display='none';
  const qo=document.getElementById('ia-quick-opts');if(qo)qo.style.display='none';
  const cr=document.getElementById('ia-confirm-row');if(cr)cr.style.display='none';
  const sb=document.getElementById('ia-start-btn');if(sb)sb.disabled=false;
}

function iaDrop(e){
  e.preventDefault();
  document.getElementById('ia-drop-zone').classList.remove('ia-drop-active');
  const file=e.dataTransfer.files[0];if(file)iaLoadFile(file);
}

function iaFileSelected(input){
  const file=input.files[0];if(file)iaLoadFile(file);input.value='';
}

function iaLoadFile(file){
  iaState.file=file;
  const ext=file.name.split('.').pop().toLowerCase();
  iaState.fileType=['jpg','jpeg','png','webp'].includes(ext)?'image':ext==='pdf'?'pdf':'text';
  const label=document.getElementById('ia-drop-label');
  if(label)label.textContent='Arquivo selecionado';
  const prev=document.getElementById('ia-file-preview');if(prev)prev.style.display='block';
  document.getElementById('ia-file-name').textContent=file.name;
  document.getElementById('ia-file-size').textContent=(file.size/1024).toFixed(0)+' KB — '+ext.toUpperCase();
  // Show image thumbnail if image
  const img=document.getElementById('ia-img-preview');
  if(iaState.fileType==='image'&&img){
    const r=new FileReader();r.onload=e=>{img.src=e.target.result;img.style.display='block';};r.readAsDataURL(file);
  } else if(img){img.style.display='none';}
  // Read as base64 for API
  const r2=new FileReader();
  r2.onload=e=>{iaState.fileB64=e.target.result.split(',')[1];};
  r2.readAsDataURL(file);
}

function iaClearFile(){
  iaState.file=null;iaState.fileType=null;iaState.fileB64=null;
  const prev=document.getElementById('ia-file-preview');if(prev)prev.style.display='none';
  const label=document.getElementById('ia-drop-label');if(label)label.textContent='Arraste um arquivo ou clique para selecionar';
  const img=document.getElementById('ia-img-preview');if(img){img.src='';img.style.display='none';}
}

// ── Add message helpers ──
function iaBotMsg(html){
  const msgs=document.getElementById('ia-chat-msgs');if(!msgs)return;
  msgs.innerHTML+=`<div class="ia-bot-msg"><div class="ia-bot-bbl">${html}</div></div>`;
  msgs.scrollTop=msgs.scrollHeight;
}
function iaUserMsg(txt){
  const msgs=document.getElementById('ia-chat-msgs');if(!msgs)return;
  msgs.innerHTML+=`<div class="ia-user-msg"><div class="ia-user-bbl">${txt}</div></div>`;
  msgs.scrollTop=msgs.scrollHeight;
}
function iaShowInput(show){
  const r=document.getElementById('ia-chat-input-row');if(r)r.style.display=show?'flex':'none';
  if(show){const i=document.getElementById('ia-chat-inp');if(i){i.value='';setTimeout(()=>i.focus(),100);}}
}
function iaShowOpts(opts){
  const el=document.getElementById('ia-quick-opts');if(!el)return;
  if(!opts||!opts.length){el.style.display='none';return;}
  el.style.display='flex';
  el.innerHTML=opts.map(o=>`<button class="ia-opt-btn" onclick="iaOptClick('${o.replace(/'/g,"\\'")}',this)">${o}</button>`).join('');
}
function iaOptClick(val,btn){
  document.querySelectorAll('.ia-opt-btn').forEach(b=>b.disabled=true);
  iaUserMsg(val);
  iaShowOpts([]);
  iaHandleAnswer(val);
}

// ── Main: start analysis ──
async function iaStartImport(){
  const textInp=document.getElementById('ia-text-input');
  const rawText=(textInp?textInp.value.trim():'');
  const hasFile=!!iaState.fileB64;
  if(!rawText&&!hasFile){toast('Envie um arquivo ou cole o texto da cotação.');return;}
  iaState.rawText=rawText;
  const sb=document.getElementById('ia-start-btn');if(sb)sb.disabled=true;
  iaBotMsg('<div style="display:flex;align-items:center;gap:8px"><div class="spn"></div>Analisando a cotação…</div>');
  iaState.step='analyzing';
  try{
    // Build message content for Claude
    const content=[];
    if(hasFile&&iaState.fileType==='image'){
      content.push({type:'image',source:{type:'base64',media_type:iaState.file.type||'image/jpeg',data:iaState.fileB64}});
    } else if(hasFile&&iaState.fileType==='pdf'){
      content.push({type:'document',source:{type:'base64',media_type:'application/pdf',data:iaState.fileB64}});
    }
    const promptText=`Você é um assistente de pedidos para o Mart Minas Atacado.

Analise esta cotação e extraia os itens. Para cada item retorne um JSON válido assim:
{"items":[{"nome":"nome do produto","quantidade":X,"unidade":"un"},...]}

Catálogo disponível (use os nomes mais próximos):
${PRODS.map(p=>`${p.sku}: ${p.nm} (${p.cat}, R$ ${p.pr.toFixed(2)}/${p.un})`).join('\n')}

${rawText?'Cotação:\n'+rawText:'Analise o arquivo enviado.'}

Responda APENAS com o JSON, sem texto adicional.`;
    content.push({type:'text',text:promptText});
    const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','anthropic-dangerous-direct-browser-allowed':'true'},body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:1000,messages:[{role:'user',content}]})});
    if(!res.ok)throw new Error('api');
    const data=await res.json();
    const txt=data.content.map(b=>b.text||'').join('').trim();
    const jsonMatch=txt.match(/\{[\s\S]*\}/);
    if(!jsonMatch)throw new Error('no json');
    const parsed=JSON.parse(jsonMatch[0]);
    // Match items to PRODS
    iaState.parsedItems=(parsed.items||[]).map(it=>{
      const q=it.nome.toLowerCase();
      const match=PRODS.find(p=>p.nm.toLowerCase().includes(q)||q.includes(p.nm.toLowerCase().split(' ')[0].toLowerCase())||p.sku.toLowerCase()===q);
      return{name:it.nome,qty:it.quantidade||1,unit:it.unidade||'un',sku:match?match.sku:null,nm:match?match.nm:it.nome,pr:match?match.pr:0,matched:!!match};
    });
    iaShowParseResult();
  }catch(e){
    // Fallback: parse text manually
    iaFallbackParse(rawText);
  }
}

function iaFallbackParse(text){
  // Simple pattern: lines with number + product name
  const lines=text.split('\n').filter(l=>l.trim());
  const items=[];
  lines.forEach(line=>{
    const m=line.match(/(\d+)\s*[xX\-]?\s*(.+)|(.+?)\s*[xX\-]\s*(\d+)/);
    if(m){
      const qty=parseInt(m[1]||m[4])||1;
      const name=(m[2]||m[3]||'').trim();
      if(name.length>2){
        const q=name.toLowerCase();
        const match=PRODS.find(p=>p.nm.toLowerCase().includes(q.split(' ')[0])||q.includes(p.nm.toLowerCase().split(' ')[0]));
        items.push({name,qty,unit:'un',sku:match?match.sku:null,nm:match?match.nm:name,pr:match?match.pr:0,matched:!!match});
      }
    }
  });
  if(items.length){iaState.parsedItems=items;iaShowParseResult();}
  else{
    // Nothing found — ask manually
    const msgs=document.getElementById('ia-chat-msgs');
    if(msgs){const l=msgs.querySelector('.spn');if(l)l.closest('.ia-bot-msg').remove();}
    iaBotMsg('Não consegui identificar produtos automaticamente. Descreva os itens neste formato:<br><strong>Ex: 10x Arroz 5kg, 5x Óleo Soya</strong>');
    iaShowInput(true);iaState.step='ask_items';
  }
}

function iaShowParseResult(){
  const msgs=document.getElementById('ia-chat-msgs');
  if(msgs){const l=msgs.querySelector('.spn');if(l)l.closest('.ia-bot-msg').remove();}
  const total=iaState.parsedItems.length;
  const matched=iaState.parsedItems.filter(i=>i.matched).length;
  iaBotMsg(`Encontrei <strong>${total} ite${total!==1?'ns':'m'}</strong> na cotação. <strong>${matched}</strong> identificado${matched!==1?'s':''} no catálogo Mart Minas.`);
  // Show item list
  const itemsHtml=iaState.parsedItems.map((it,i)=>`<div class="ia-item-row">
    <div style="flex:1;min-width:0">
      <div style="font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${it.nm}</div>
      ${it.matched?`<div class="ia-match-ok">Localizado: ${it.sku}</div>`:`<div class="ia-match-warn">Aproximado — confirmar</div>`}
    </div>
    <input type="number" min="1" value="${it.qty}" onchange="iaState.parsedItems[${i}].qty=Math.max(1,parseInt(this.value)||1)">
    <span style="font-size:11px;color:var(--muted)">${it.unit}</span>
    <button class="bic" onclick="iaState.parsedItems.splice(${i},1);iaShowParseResult()" title="Remover" style="flex-shrink:0"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><line x1="2" y1="2" x2="10" y2="10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="10" y1="2" x2="2" y2="10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
  </div>`).join('');
  const msgDiv=document.createElement('div');
  msgDiv.className='ia-bot-msg';
  msgDiv.style.flexDirection='column';
  msgDiv.innerHTML=`<div style="background:var(--bg);border:1px solid var(--brd);border-radius:var(--rl);overflow:hidden;margin-top:4px;width:100%">${itemsHtml}</div>`;
  const ms=document.getElementById('ia-chat-msgs');if(ms){ms.appendChild(msgDiv);ms.scrollTop=ms.scrollHeight;}
  // Ask for client
  setTimeout(()=>{
    iaBotMsg('Para qual cliente é este pedido?');
    const opts=CLIENTS.slice(0,5).map(c=>c.nm.split(' ')[0]+(c.nm.split(' ')[1]?' '+c.nm.split(' ')[1]:''));
    iaShowOpts([...opts,'Outro cliente']);
    iaState.step='ask_client';
  },400);
}

function iaChatReply(){
  const inp=document.getElementById('ia-chat-inp');
  const val=inp?inp.value.trim():'';if(!val)return;
  iaShowInput(false);iaUserMsg(val);iaHandleAnswer(val);
}

function iaHandleAnswer(val){
  if(iaState.step==='ask_client'){
    // Match client
    const q=val.toLowerCase();
    const found=CLIENTS.find(c=>c.nm.toLowerCase().includes(q)||q.includes(c.nm.toLowerCase().split(' ')[0]));
    if(found){
      selCid=found.id;iaState.answers.client=found;
      iaBotMsg(`Cliente: <strong>${found.nm}</strong>. Qual a condição de pagamento?`);
      iaShowOpts(['À vista','28 dias','30/60 dias','Boleto 30 dias']);
      iaState.step='ask_pay';
    } else {
      iaBotMsg('Não encontrei. Escolha da lista ou informe parte do nome:');
      iaShowOpts(CLIENTS.slice(0,6).map(c=>c.nm.split(' ').slice(0,2).join(' ')));
      iaShowInput(true);
    }
  } else if(iaState.step==='ask_pay'){
    const payMap={'À vista':'av','28 dias':'28d','30/60 dias':'3060','Boleto 30 dias':'bol'};
    iaState.answers.pay=payMap[val]||'28d';
    // Done
    iaState.step='done';
    const unmatched=iaState.parsedItems.filter(i=>!i.matched).length;
    iaBotMsg(`Tudo certo! Pedido montado com <strong>${iaState.parsedItems.length} itens</strong> para <strong>${iaState.answers.client?.nm||'cliente selecionado'}</strong>${unmatched>0?` — <span style="color:var(--amb)">${unmatched} ite${unmatched!==1?'ns não foram':'m não foi'} encontrado${unmatched!==1?'s':''} no catálogo e ser${unmatched!==1?'ão':'á'} ignorado${unmatched!==1?'s':''}</span>`:''}.`);
    const cr=document.getElementById('ia-confirm-row');if(cr)cr.style.display='block';
  } else if(iaState.step==='ask_items'){
    // Parse manual input
    const parts=val.split(/[,;]+/);
    iaState.parsedItems=[];
    parts.forEach(p=>{
      const m=p.trim().match(/(\d+)\s*[xX]?\s*(.+)|(.+?)\s*[xX]\s*(\d+)/);
      if(m){
        const qty=parseInt(m[1]||m[4])||1;
        const name=(m[2]||m[3]||'').trim();
        const q=name.toLowerCase();
        const match=PRODS.find(p=>p.nm.toLowerCase().includes(q.split(' ')[0])||q.includes(p.nm.toLowerCase().split(' ')[0]));
        if(name.length>1)iaState.parsedItems.push({name,qty,unit:'un',sku:match?match.sku:null,nm:match?match.nm:name,pr:match?match.pr:0,matched:!!match});
      }
    });
    if(iaState.parsedItems.length)iaShowParseResult();
    else{iaBotMsg('Não entendi o formato. Tente: <strong>10x Arroz Tio João, 5x Óleo Soya</strong>');iaShowInput(true);}
  }
}

function iaConfirmImport(){
  // Build OI from matched items
  const toAdd=iaState.parsedItems.filter(i=>i.matched&&i.sku);
  if(!toAdd.length){toast('Nenhum item do catálogo identificado para importar.');return;}
  OI=[];
  toAdd.forEach(it=>{
    const p=PRODS.find(x=>x.sku===it.sku);
    if(p)OI.push({...p,qty:Math.max(1,parseInt(it.qty)||1)});
  });
  // Set payment
  const pe=document.getElementById('pay-cond');
  if(pe&&iaState.answers.pay)pe.value=iaState.answers.pay;
  // Switch to novo tab
  ptab('novo',null);
  // Small delay so DOM renders
  setTimeout(()=>{rObCl();rOI();toast(`${OI.length} ite${OI.length!==1?'ns':'m'} importado${OI.length!==1?'s':''} da cotação com sucesso.`);},80);
}

function rObCl(){
  const el=document.getElementById('ob-client');if(!el)return;
  const c=CLIENTS.find(x=>x.id===selCid)||CLIENTS[0];
  el.innerHTML=`<div class="cl-select-card" onclick="openSelCl()">
    <div class="cl-av"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="var(--grn)" stroke-width="1.6"/><path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" stroke="var(--grn)" stroke-width="1.6" stroke-linecap="round"/></svg></div>
    <div style="flex:1"><div class="cl-nm">${c.nm}</div><div class="cl-dt">${c.doc} — ${c.seg} — Limite: R$ ${c.cred.toLocaleString('pt-BR')} <span class="bdg b-c${c.cv}" style="margin-left:8px">Curva ${c.cv}</span></div></div>
    <button class="btn btn-gl btn-xs" style="flex-shrink:0">Trocar</button>
  </div>`;
}

let pdT;
function searchProd(q){
  clearTimeout(pdT);const dd=document.getElementById('pd-dd');
  if(!q.trim()){dd.classList.remove('open');return;}
  pdT=setTimeout(()=>{
    const found=PRODS.filter(p=>p.nm.toLowerCase().includes(q.toLowerCase())||p.sku.toLowerCase().includes(q.toLowerCase())).slice(0,9);
    if(!found.length){dd.classList.remove('open');return;}
    const stkBadge=p=>{
      if(p.stk<p.min*.3) return`<span style="display:inline-flex;align-items:center;gap:4px;background:var(--red-l);color:var(--red);font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:100px"><span style="width:5px;height:5px;border-radius:50%;background:var(--red);display:inline-block"></span>Estoque crítico — ${p.stk} un</span>`;
      if(p.stk<p.min) return`<span style="display:inline-flex;align-items:center;gap:4px;background:var(--amb-l);color:var(--amb);font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:100px"><span style="width:5px;height:5px;border-radius:50%;background:var(--amb);display:inline-block"></span>Estoque baixo — ${p.stk} un</span>`;
      return`<span style="display:inline-flex;align-items:center;gap:4px;background:var(--grn-l);color:var(--grn-d);font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:100px"><span style="width:5px;height:5px;border-radius:50%;background:var(--grn);display:inline-block"></span>Disponível — ${p.stk} un</span>`;
    };
    dd.innerHTML=found.map(p=>`<div class="pd-item" onmousedown="addOI('${p.sku}')">
      <div class="pd-ic"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="var(--slate)" stroke-width="1.5"/></svg></div>
      <div style="flex:1;min-width:0">
        <div class="pd-nm">${p.nm}</div>
        <div class="pd-mt" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:3px">
          <span style="color:var(--slate);font-size:10.5px">${p.sku} — ${p.cat}</span>
          ${stkBadge(p)}
        </div>
      </div>
      <div class="pd-pr">R$ ${p.pr.toFixed(2)}<span style="font-size:10px;color:var(--slate);font-weight:400">/${p.un}</span></div>
    </div>`).join('');
    dd.classList.add('open');
  },160);
}

function addOI(sku,qty=1){
  const p=PRODS.find(x=>x.sku===sku);if(!p)return;
  const ex=OI.find(x=>x.sku===sku);if(ex)ex.qty+=qty;else OI.push({...p,qty});
  const si=document.getElementById('pd-input');if(si)si.value='';
  document.getElementById('pd-dd').classList.remove('open');
  rOI();toast(`${p.nm} adicionado ao pedido`);
}

function rOI(){
  const list=document.getElementById('ob-list'),empty=document.getElementById('ob-empty');
  const cntEl=document.getElementById('ob-cnt'),qb=document.getElementById('btn-quote');
  if(!list||!empty)return;
  const cnt=OI.reduce((s,i)=>s+i.qty,0);
  if(cntEl)cntEl.textContent=`${OI.length} ${OI.length===1?'item':'itens'} — ${cnt} unidade${cnt!==1?'s':''}`;
  if(qb)qb.disabled=OI.length===0;
  if(!OI.length){list.style.display='none';empty.style.display='';rSum();return;}
  empty.style.display='none';list.style.display='block';
  const acc=['#1e6b34','#1e40af','#b45309','#5b21b6','#0e7490','#9f1239','#92400e','#1e3a5f'];
  list.innerHTML=OI.map((it,i)=>`<div class="ol-row">
    <div class="ol-acc" style="background:${acc[i%acc.length]}"></div>
    <div class="ol-info">
      <div class="ol-nm">${it.nm}</div>
      <div class="ol-sk">${it.sku} — R$ ${it.pr.toFixed(2)} / ${it.un}</div>
    </div>
    <div class="qty-c">
      <button class="qty-btn" onclick="chgOI(${i},-1)">&#8722;</button>
      <input
        class="qty-inp"
        type="number"
        min="1"
        value="${it.qty}"
        oninput="setOIQty(${i},this.value)"
        onblur="fixOIQty(${i},this)"
      >
      <button class="qty-btn" onclick="chgOI(${i},1)">&#43;</button>
    </div>
    <select
      class="unit-sel"
      onchange="setOIUnit(${i},this.value)"
    ><option value="Unidade" ${(it.selectedUnit||'Unidade')==='Unidade'?'selected':''}>Unidade</option><option value="Caixa" ${(it.selectedUnit||'')==='Caixa'?'selected':''}>Caixa</option><option value="Conjunto" ${(it.selectedUnit||'')==='Conjunto'?'selected':''}>Conjunto</option></select>
    <div class="ol-pr">
      <div class="ol-tot">R$ ${(it.pr*it.qty).toLocaleString('pt-BR',{minimumFractionDigits:2})}</div>
      <div class="ol-unit">R$ ${it.pr.toFixed(2)} / un</div>
    </div>
    <button class="bic" onclick="rmOI(${i})" title="Remover">&#x2715;</button>
  </div>`).join('');
  rSum();
}

function chgOI(i,d){OI[i].qty=Math.max(1,OI[i].qty+d);rOI();}
function setOIQty(i,v){const n=parseInt(v);if(!isNaN(n)&&n>=1){OI[i].qty=n;rSum();const l=document.getElementById('ob-cnt');if(l){const cnt=OI.reduce((s,x)=>s+x.qty,0);l.textContent=`${OI.length} ${OI.length===1?'item':'itens'} — ${cnt} unidade${cnt!==1?'s':''}`;}};}
function fixOIQty(i,el){if(!el.value||parseInt(el.value)<1){OI[i].qty=1;el.value=1;rSum();}}
function setOIUnit(i,v){OI[i].selectedUnit=v;}
function rmOI(i){OI.splice(i,1);rOI();toast('Item removido do pedido');}

function setDisc(pct,el){
  document.querySelectorAll('.disc-sel .dc-btn').forEach(b=>b.classList.remove('on'));
  el.classList.add('on');disc=pct;rSum();
}

function rSum(){
  const sub=OI.reduce((s,i)=>s+(i.pr*i.qty),0),dv=sub*(disc/100),tot=sub-dv;
  const s=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
  s('s-sub','R$ '+sub.toLocaleString('pt-BR',{minimumFractionDigits:2}));
  s('s-dsc','&#8722; R$ '+dv.toLocaleString('pt-BR',{minimumFractionDigits:2}));
  s('s-tot','R$ '+tot.toLocaleString('pt-BR',{minimumFractionDigits:2}));
}

async function loadAIRecs(){
  const el=document.getElementById('ai-recs');if(!el)return;
  const c=CLIENTS.find(x=>x.id===selCid)||CLIENTS[0];
  el.innerHTML=`<div style="padding:14px;text-align:center;color:var(--muted);font-size:12px"><div class="spinner" style="margin:0 auto 8px"></div>Analisando histórico de ${c.nm.split(' ')[0]}...</div>`;
  await sl(900);
  const map={
    1:[{sku:'SAB-OMO-1KG',r:'Compra regularmente — estoque disponível'},{sku:'DES-SOL-500',r:'Não consta no pedido atual'},{sku:'ACU-UNI-5KG',r:'Alta demanda na região esta semana'}],
    2:[{sku:'ARR-TIO-5KG',r:'Produto favorito — ideal para reativação'},{sku:'OLE-SOY-900',r:'Promoção disponível esta semana'},{sku:'PAP-SAN-12',r:'Excelente giro, preço competitivo'}],
    3:[{sku:'SHA-SUN-400',r:'Ainda não compra higiene pessoal'},{sku:'SAB-LUX-90',r:'Margem alta, fácil de comercializar'},{sku:'CRE-COL-90',r:'Produto novo no catálogo'}],
    4:[{sku:'ARR-TIO-5KG',r:'Maior volume histórico neste cliente'},{sku:'FEI-CHI-1KG',r:'Combo arroz e feijão sempre aceito'},{sku:'MAL-LAV-1KG',r:'Giro alto, reposição frequente'}],
    6:[{sku:'CAF-MEL-500',r:'Perfil gourmet — café especial ideal'},{sku:'CAF-PIL-500',r:'Bestseller da categoria'}],
    9:[{sku:'SHA-SUN-400',r:'Não compra higiene premium ainda'},{sku:'ALV-AXE-150',r:'Alta demanda no segmento'},{sku:'DES-SOL-500',r:'Reposição semanal neste cliente'}],
  };
  const recs=map[selCid]||[{sku:'ARR-TIO-5KG',r:'Alta rotatividade'},{sku:'FEI-CHI-1KG',r:'Combo popular'},{sku:'OLE-SOY-900',r:'Boa margem'}];
  const el2=document.getElementById('ai-recs');if(!el2)return;
  el2.innerHTML=recs.map(r=>{
    const p=PRODS.find(x=>x.sku===r.sku)||{};
    return`<div class="ai-item"><div style="width:28px;height:28px;background:var(--bg2);border-radius:var(--r);display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="var(--slate)" stroke-width="1.5"/></svg></div><div class="ai-i-info"><div class="ai-i-nm">${p.nm||r.sku}</div><div class="ai-i-rs">${r.r}</div></div><button class="btn-ar" onclick="addOI('${r.sku}')">Adicionar</button></div>`;
  }).join('');
}

function openQuote(){
  if(!OI.length){toast('Adicione produtos ao pedido');return;}
  const c=CLIENTS.find(x=>x.id===selCid)||CLIENTS[0];
  const maxN=Math.max(...ORDERS.map(o=>parseInt(o.id.split('-')[1])));
  const num='MM-'+(maxN+1);
  const sub=OI.reduce((s,i)=>s+(i.pr*i.qty),0),dv=sub*(disc/100),tot=sub-dv;
  const pe=document.getElementById('pay-cond'),de=document.getElementById('del-opt'),oe=document.getElementById('ob-obs');
  const pv=pe?pe.value:'28d',delv=de?de.value:'',obs=oe?oe.value:'';
  const s=(id,v,h=false)=>{const e=document.getElementById(id);if(e){if(h)e.innerHTML=v;else e.textContent=v;}};
  s('q-num',num);s('q-cli',c.nm);s('q-pay',PAYLBL[pv]||pv);s('q-del',delv);
  s('q-date','Gerada em '+new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'}));
  s('q-tbody',OI.map(it=>`<tr><td><strong>${it.nm}</strong></td><td style="color:var(--muted);font-size:11px">${it.sku}</td><td>${it.qty}</td><td style="color:var(--muted)">${it.selectedUnit||it.un}</td><td>R$ ${it.pr.toFixed(2)}</td><td style="font-weight:700;color:var(--grn)">R$ ${(it.pr*it.qty*(1-disc/100)).toLocaleString('pt-BR',{minimumFractionDigits:2})}</td></tr>`).join(''),true);
  s('q-total','R$ '+tot.toLocaleString('pt-BR',{minimumFractionDigits:2}));
  s('q-savings',disc>0?`Desconto de ${disc}% aplicado — Economia de R$ ${dv.toLocaleString('pt-BR',{minimumFractionDigits:2})}`:'Sem desconto aplicado');
  s('q-obs',obs?`Observações: ${obs}`:'Sem observações adicionais');
  // Reset loja selector
  const ql=document.getElementById('q-loja');if(ql)ql.value='';
  const qe=document.getElementById('q-loja-err');if(qe)qe.style.display='none';
  openM('modal-quote');
}

function confirmOrder(){
  // Validar loja obrigatória
  const lojaEl=document.getElementById('q-loja');
  const loja=lojaEl?lojaEl.value:'';
  if(!loja){
    const err=document.getElementById('q-loja-err');if(err)err.style.display='inline';
    lojaEl.focus();return;
  }
  const c=CLIENTS.find(x=>x.id===selCid)||CLIENTS[0];
  const maxN=Math.max(...ORDERS.map(o=>parseInt(o.id.split('-')[1])));
  const num='MM-'+(maxN+1);
  const sub=OI.reduce((s,i)=>s+(i.pr*i.qty),0),tot=Math.round(sub*(1-disc/100));
  const pe=document.getElementById('pay-cond'),de=document.getElementById('del-opt'),oe=document.getElementById('ob-obs');
  const pv=pe?pe.value:'28d';
  ORDERS.unshift({id:num,cid:c.id,cl:c.nm,items:OI.map(i=>({sku:i.sku,qty:i.qty})),val:tot,pay:PAYLBL[pv]||pv,del:de?de.value:'',st:'pen',dt:'Hoje',disc,obs:oe?oe.value:'',loja:`Loja ${loja}`});
  PROFILE.fat+=tot;c.ld=0;c.tot++;
  OI.forEach(it=>{const p=PRODS.find(x=>x.sku===it.sku);if(p)p.stk=Math.max(0,p.stk-it.qty);});
  closeM('modal-quote');OI=[];disc=0;
  document.querySelectorAll('#pg-pedidos .disc-sel .dc-btn').forEach((b,i)=>b.classList.toggle('on',i===0));
  rOI();updateSB();
  const bdg=document.getElementById('bdg-ped');if(bdg)bdg.textContent=ORDERS.filter(o=>o.st==='pen').length;
  toast(`Pedido ${num} confirmado — Loja ${loja} — R$ ${tot.toLocaleString('pt-BR',{minimumFractionDigits:2})}`);
  setTimeout(()=>{go('pedidos');setTimeout(()=>ptab('lista',null),60);},900);
}

function waShare(){
  const c=CLIENTS.find(x=>x.id===selCid)||CLIENTS[0];
  const tot=OI.reduce((s,i)=>s+(i.pr*i.qty),0)*(1-disc/100);
  const msg=`Prezado(a) ${c.nm.split(' ')[0]},\n\nSegue cotação Mart Minas:\n${OI.map(i=>`• ${i.nm} x${i.qty} = R$ ${(i.pr*i.qty).toFixed(2)}`).join('\n')}\n\nTotal: R$ ${tot.toFixed(2)}\n\nMart Minas — Aqui você compra mais barato!`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank');
}

// ══════════════════════════════════
// ORDER LIST
// ══════════════════════════════════
function rOrdList(){
  const s=document.getElementById('ped-sub');if(s)s.textContent=`${ORDERS.length} pedidos no mês — ${ORDERS.filter(o=>o.st==='pen').length} pendentes de confirmação`;
  rOrdsTable('ord-tbody',ORDERS);
}

function rOrdsTable(tid,orders){
  const el=document.getElementById(tid);if(!el)return;
  const list=ordFilter?orders.filter(o=>o.st===ordFilter):orders;
  el.innerHTML=list.map(o=>`<tr onclick="openOrdDtl('${o.id}')">
    <td><strong>${o.id}</strong></td><td>${o.cl}</td><td>${o.items.length} itens</td>
    <td><strong>R$ ${o.val.toLocaleString('pt-BR',{minimumFractionDigits:2})}</strong></td>
    <td style="color:var(--slate)">${o.pay}</td>
    <td style="color:var(--slate)">${o.loja||'—'}</td>
    <td><span class="bdg ${SCLS[o.st]}">${SLBL[o.st]}</span></td>
    <td style="color:var(--slate)">${o.dt}</td>
    <td onclick="event.stopPropagation()" style="display:flex;gap:5px">
      ${o.st==='pen'?`<button class="btn btn-gl btn-xs" onclick="advOrd('${o.id}');event.stopPropagation()">Confirmar</button>`:''}
      <button class="btn btn-s btn-xs" onclick="openOrdDtl('${o.id}');event.stopPropagation()">Abrir</button>
    </td>
  </tr>`).join('');
}

function filterOrders(v){ordFilter=v;rOrdList();}

function openOrdDtl(id){
  const o=ORDERS.find(x=>x.id===id);if(!o)return;
  const sub=o.items.reduce((s,i)=>{const p=PRODS.find(x=>x.sku===i.sku)||{pr:0};return s+(p.pr*i.qty);},0);
  const dv=sub*(o.disc/100);
  document.getElementById('ord-ttl').textContent='Pedido '+o.id;
  document.getElementById('ord-sub').textContent=o.cl+' — '+o.dt;
  document.getElementById('ord-body').innerHTML=`
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px">
      <div class="mf"><div class="mf-l">Status</div><div class="mf-v"><span class="bdg ${SCLS[o.st]}">${SLBL[o.st]}</span></div></div>
      <div class="mf"><div class="mf-l">Pagamento</div><div class="mf-v">${o.pay}</div></div>
      <div class="mf"><div class="mf-l">Entrega</div><div class="mf-v" style="font-size:12px">${o.del||'—'}</div></div>
      <div class="mf"><div class="mf-l">Desconto</div><div class="mf-v">${o.disc}%</div></div>
      <div class="mf"><div class="mf-l">Loja de Faturamento</div><div class="mf-v" style="color:var(--grn-d)">${o.loja||'—'}</div></div>
    </div>
    <table class="tbl" style="margin-bottom:14px"><thead><tr><th>Produto</th><th>Qtd</th><th>Pr. Unit.</th><th>Subtotal</th></tr></thead>
    <tbody>${o.items.map(it=>{const p=PRODS.find(x=>x.sku===it.sku)||{pr:0,nm:it.sku,un:'un'};return`<tr><td><strong>${p.nm}</strong></td><td>${it.qty}</td><td>R$ ${p.pr.toFixed(2)}/${p.un}</td><td><strong>R$ ${(p.pr*it.qty).toLocaleString('pt-BR',{minimumFractionDigits:2})}</strong></td></tr>`;}).join('')}</tbody></table>
    <div style="background:var(--grn-xl);border:1px solid rgba(30,107,52,.18);border-radius:var(--rxl);padding:14px 18px;display:flex;justify-content:space-between;align-items:center">
      <div>
        <div style="font-size:12px;color:var(--slate)">Subtotal: R$ ${sub.toLocaleString('pt-BR',{minimumFractionDigits:2})}</div>
        ${o.disc>0?`<div style="font-size:12px;color:var(--grn)">Desconto ${o.disc}%: menos R$ ${dv.toLocaleString('pt-BR',{minimumFractionDigits:2})}</div>`:''}
      </div>
      <div style="font-family:var(--font-h);font-size:22px;font-weight:700;color:var(--grn-d)">R$ ${o.val.toLocaleString('pt-BR',{minimumFractionDigits:2})}</div>
    </div>
    ${o.obs?`<div style="margin-top:10px;padding:10px 12px;background:var(--bg);border:1px solid var(--brd);border-radius:var(--rl);font-size:12.5px;color:var(--slate)"><strong>Observações:</strong> ${o.obs}</div>`:''}`;
  document.getElementById('ord-foot').innerHTML=`
    ${o.st==='pen'?`<button class="btn btn-p btn-sm" onclick="advOrd('${id}');closeM('modal-ord')">Confirmar Pedido</button>`:''}
    ${['pen','con','pro'].includes(o.st)?`<button class="btn btn-rl btn-sm" onclick="cancelOrd('${id}')">Cancelar</button>`:''}
    ${o.st==='del'?`<button class="btn btn-gl btn-sm" onclick="toast('Nota fiscal disponível para download')">Nota Fiscal</button>`:''}
    <button class="btn btn-s btn-sm" onclick="closeM('modal-ord')">Fechar</button>`;
  openM('modal-ord');
}

function advOrd(id){
  const o=ORDERS.find(x=>x.id===id);if(!o)return;
  const flow={pen:'con',con:'pro',pro:'del'};
  if(flow[o.st]){o.st=flow[o.st];toast(`Pedido ${id}: ${SLBL[o.st]}`);rOrdList();const b=document.getElementById('bdg-ped');if(b)b.textContent=ORDERS.filter(x=>x.st==='pen').length;}
}

function cancelOrd(id){
  const o=ORDERS.find(x=>x.id===id);if(!o)return;
  if(o.st==='del'){toast('Pedido já faturado, não é possível cancelar');return;}
  o.st='can';closeM('modal-ord');toast(`Pedido ${id} cancelado`);rOrdList();
  const b=document.getElementById('bdg-ped');if(b)b.textContent=ORDERS.filter(x=>x.st==='pen').length;
}

// ══════════════════════════════════
// CLIENT PICKER
// ══════════════════════════════════
function openSelCl(){renderSelCl('');openM('modal-selcl');}

function renderSelCl(q){
  const found=q?CLIENTS.filter(c=>c.nm.toLowerCase().includes(q.toLowerCase())||c.doc.includes(q)):CLIENTS;
  document.getElementById('selcl-list').innerHTML=found.map(c=>`
    <div style="display:flex;align-items:center;gap:11px;padding:10px 12px;border-radius:var(--rl);cursor:pointer;transition:background .1s;border-bottom:1px solid var(--brd)" onmouseenter="this.style.background='var(--grn-xl)'" onmouseleave="this.style.background=''" onclick="pickCl(${c.id})">
      <div style="width:36px;height:36px;border-radius:9px;background:var(--bg);border:1px solid var(--brd);display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="var(--slate)" stroke-width="1.6"/><path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" stroke="var(--slate)" stroke-width="1.6" stroke-linecap="round"/></svg></div>
      <div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700">${c.nm}</div><div style="font-size:11px;color:var(--slate)">${c.doc} — ${c.seg} — ${c.ld} dias sem pedido</div></div>
      <span class="bdg b-c${c.cv}">Curva ${c.cv}</span>
      ${c.ld>=15?'<span class="bdg b-can" style="font-size:10px">Inativo</span>':''}
    </div>`).join('');
}

function pickCl(id){selCid=id;closeM('modal-selcl');rObCl();loadAIRecs();toast('Cliente selecionado: '+CLIENTS.find(c=>c.id===id)?.nm);}

// ══════════════════════════════════
// CLIENTS
// ══════════════════════════════════
function rClients(){
  document.getElementById('cl-total').textContent=CLIENTS.length;
  let list=CLIENTS;
  if(clF.q)list=list.filter(c=>c.nm.toLowerCase().includes(clF.q.toLowerCase())||c.doc.includes(clF.q));
  if(clF.cv)list=list.filter(c=>c.cv===clF.cv);
  const bgCv={A:'var(--grn-l)',B:'var(--blu-l)',C:'var(--amb-l)'};
  document.getElementById('cl-grid').innerHTML=list.map(c=>`
    <div class="cl-card${c.ld>=15?' flag-inactive':''}" onclick="openClDtl(${c.id})">
      <div class="cc-top">
        <div class="cc-av" style="background:${bgCv[c.cv]}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="var(--slate)" stroke-width="1.5"/><path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" stroke="var(--slate)" stroke-width="1.5" stroke-linecap="round"/></svg></div>
        <div style="flex:1;min-width:0"><div class="cc-nm">${c.nm}</div><div class="cc-sg">${c.seg} — ${c.doc}</div></div>
        <span class="bdg b-c${c.cv}">Curva ${c.cv}</span>
      </div>
      <div class="cc-stats">
        <div class="cc-stat"><div class="cc-sv">R$ ${c.tk.toLocaleString('pt-BR')}</div><div class="cc-sl">Ticket médio</div></div>
        <div class="cc-stat"><div class="cc-sv">${c.tot} pedidos</div><div class="cc-sl">Histórico</div></div>
        <div class="cc-stat"><div class="cc-sv" style="color:${c.ld>=30?'var(--red)':c.ld>=15?'var(--amb)':'var(--grn)'}">Há ${c.ld}d</div><div class="cc-sl">Último pedido</div></div>
        <div class="cc-stat"><div class="cc-sv">R$ ${c.cred.toLocaleString('pt-BR')}</div><div class="cc-sl">Limite crédito</div></div>
      </div>
      <div class="cc-ai"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="9" stroke="var(--grn)" stroke-width="1.6"/><path d="M12 8v4l2.5 2.5" stroke="var(--grn)" stroke-width="1.6" stroke-linecap="round"/></svg>${c.tip}</div>
      <div class="cc-acts">
        <button class="cc-btn p" onclick="event.stopPropagation();selCid=${c.id};startOrder()">Novo Pedido</button>
        <button class="cc-btn" onclick="event.stopPropagation();callCl(${c.id})">Ligar</button>
        <button class="cc-btn" onclick="event.stopPropagation();openClDtl(${c.id})">Ver</button>
      </div>
    </div>`).join('');
}

function filterCL(q){clF.q=q;rClients();}
function filterCrv(cv){clF.cv=cv;rClients();}
function callCl(id){const c=CLIENTS.find(x=>x.id===id);toast(`Ligando para ${c.nm} — ${c.tel}`);}

function openClDtl(id){
  const c=CLIENTS.find(x=>x.id===id);if(!c)return;
  const ords=ORDERS.filter(o=>o.cid===id);
  const fatTot=ords.reduce((s,o)=>s+o.val,0);
  document.getElementById('cl-ttl').textContent=c.nm;
  document.getElementById('cl-sub').textContent=`${c.seg} — Curva ${c.cv}${c.ld>=15?' — Inativo há '+c.ld+' dias':''}`;
  document.getElementById('cl-body').innerHTML=`
    <div class="meta2">
      <div class="mf"><div class="mf-l">CNPJ</div><div class="mf-v">${c.doc}</div></div>
      <div class="mf"><div class="mf-l">Telefone</div><div class="mf-v">${c.tel}</div></div>
      <div class="mf"><div class="mf-l">Endereço</div><div class="mf-v" style="font-size:12.5px">${c.addr}</div></div>
      <div class="mf"><div class="mf-l">Limite de Crédito</div><div class="mf-v" style="color:var(--grn-d)">R$ ${c.cred.toLocaleString('pt-BR')}</div></div>
      <div class="mf"><div class="mf-l">Total Faturado</div><div class="mf-v">R$ ${fatTot.toLocaleString('pt-BR',{minimumFractionDigits:2})}</div></div>
      <div class="mf"><div class="mf-l">Último Pedido</div><div class="mf-v" style="color:${c.ld>=30?'var(--red)':c.ld>=15?'var(--amb)':'var(--grn)'}">Há ${c.ld} dias</div></div>
    </div>
    <div style="background:var(--grn-xl);border:1px solid rgba(30,107,52,.15);border-radius:var(--rl);padding:10px 14px;margin-bottom:16px;font-size:13px;color:var(--grn-d);display:flex;gap:7px;line-height:1.5">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="9" stroke="var(--grn)" stroke-width="1.6"/><path d="M12 8v4l2.5 2.5" stroke="var(--grn)" stroke-width="1.6" stroke-linecap="round"/></svg>
      <span><strong>Análise IA:</strong> ${c.tip}</span>
    </div>
    ${ords.length?`<div style="font-size:13px;font-weight:700;margin-bottom:9px">Pedidos recentes</div>
    <table class="tbl"><thead><tr><th>N°</th><th>Valor</th><th>Status</th><th>Data</th></tr></thead>
    <tbody>${ords.slice(0,5).map(o=>`<tr onclick="openOrdDtl('${o.id}')"><td><strong>${o.id}</strong></td><td>R$ ${o.val.toLocaleString('pt-BR',{minimumFractionDigits:2})}</td><td><span class="bdg ${SCLS[o.st]}">${SLBL[o.st]}</span></td><td>${o.dt}</td></tr>`).join('')}</tbody></table>`
    :'<div class="empty" style="padding:20px"><div class="empty-ic"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" opacity=".35"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="var(--slate)" stroke-width="1.5"/><rect x="9" y="3" width="6" height="4" rx="1" stroke="var(--slate)" stroke-width="1.5"/></svg></div><div class="empty-tx">Nenhum pedido registrado</div></div>'}`;
  document.getElementById('cl-foot').innerHTML=`
    <button class="btn btn-p btn-sm" onclick="selCid=${id};closeM('modal-cl');startOrder()">Criar Pedido</button>
    <button class="btn btn-s btn-sm" onclick="callCl(${id})">Ligar</button>
    <button class="btn btn-s btn-sm" onclick="closeM('modal-cl')">Fechar</button>`;
  openM('modal-cl');
}

function openNewCl(){['nc-nm','nc-doc','nc-tel','nc-addr'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});document.getElementById('nc-cred').value='5000';openM('modal-newcl');}

function saveNewCl(){
  const nm=document.getElementById('nc-nm')?.value.trim();if(!nm){toast('Informe o nome do cliente');return;}
  CLIENTS.push({id:Math.max(...CLIENTS.map(c=>c.id))+1,nm,doc:document.getElementById('nc-doc')?.value||'—',cv:document.getElementById('nc-crv')?.value||'C',ld:0,tk:0,tot:0,seg:document.getElementById('nc-seg')?.value||'Mercearia',tip:'Novo cliente — histórico em construção.',inativo:false,cred:parseFloat(document.getElementById('nc-cred')?.value)||2000,addr:document.getElementById('nc-addr')?.value||'—',tel:document.getElementById('nc-tel')?.value||'—',obs:''});
  closeM('modal-newcl');rClients();document.getElementById('cl-total').textContent=CLIENTS.length;
  toast(`Cliente cadastrado com sucesso`);
}

// ══════════════════════════════════
// INATIVOS
// ══════════════════════════════════
function rInat(){
  let list=CLIENTS.filter(c=>c.ld>=15).sort((a,b)=>b.ld-a.ld);
  if(inatF==='urgente')list=list.filter(c=>c.ld>=30);
  else if(inatF==='atencao')list=list.filter(c=>c.ld>=20&&c.ld<30);
  else if(inatF==='normal')list=list.filter(c=>c.ld>=15&&c.ld<20);
  const total=CLIENTS.filter(c=>c.ld>=15).length;
  const urg=CLIENTS.filter(c=>c.ld>=30).length;
  const warn=CLIENTS.filter(c=>c.ld>=20&&c.ld<30).length;
  const pot=CLIENTS.filter(c=>c.ld>=15).reduce((s,c)=>s+c.tk,0);
  document.getElementById('inat-sub').textContent=`${total} clientes sem pedido há 15 dias ou mais — Potencial de R$ ${pot.toLocaleString('pt-BR')}`;
  document.getElementById('inat-kpis').innerHTML=`
    <div class="kpi ac-r" onclick="filterInat('urgente')" style="cursor:pointer">
      <div class="kpi-top"><div class="kpi-ico ki-r"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="var(--red)" stroke-width="1.6"/><line x1="12" y1="9" x2="12" y2="13" stroke="var(--red)" stroke-width="1.6" stroke-linecap="round"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="var(--red)" stroke-width="2" stroke-linecap="round"/></svg></div></div>
      <div class="kpi-val" style="color:var(--red)">${urg}</div>
      <div class="kpi-lbl">Urgente — mais de 30 dias</div>
      <div class="kpi-meta">Risco elevado de perda definitiva</div>
    </div>
    <div class="kpi ac-a" onclick="filterInat('atencao')" style="cursor:pointer">
      <div class="kpi-top"><div class="kpi-ico ki-a"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="var(--amb)" stroke-width="1.6"/><path d="M12 8v4" stroke="var(--amb)" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="16" r="1" fill="var(--amb)"/></svg></div></div>
      <div class="kpi-val" style="color:var(--amb)">${warn}</div>
      <div class="kpi-lbl">Atenção — 20 a 30 dias</div>
      <div class="kpi-meta">Contato necessário esta semana</div>
    </div>
    <div class="kpi ac-b" onclick="filterInat('')" style="cursor:pointer">
      <div class="kpi-top"><div class="kpi-ico ki-b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="4" stroke="var(--blu)" stroke-width="1.6"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke="var(--blu)" stroke-width="1.6" stroke-linecap="round"/><path d="M16 11l2 2 4-4" stroke="var(--blu)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>
      <div class="kpi-val">${total}</div>
      <div class="kpi-lbl">Total de inativos</div>
      <div class="kpi-meta">R$ ${(pot/1000).toFixed(0)}k em receita potencial</div>
    </div>`;
  if(!list.length){document.getElementById('inat-list').innerHTML='<div class="empty" style="padding:40px"><div class="empty-ic"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" opacity=".3"><path d="M5 13l4 4L19 7" stroke="var(--grn)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="empty-tx">Nenhum inativo neste filtro</div></div>';return;}
  const bgCv={A:'var(--grn-l)',B:'var(--blu-l)',C:'var(--amb-l)'};
  document.getElementById('inat-list').innerHTML=list.map(c=>{
    const cls=c.ld>=30?'urgente':c.ld>=20?'atencao':'normal';
    const pillCls=c.ld>=30?'ip-u':c.ld>=20?'ip-a':'ip-n';
    const pLabel=c.ld>=30?'Urgente':c.ld>=20?'Atenção':'Normal';
    const dColor=c.ld>=30?'var(--red)':c.ld>=20?'var(--amb)':'var(--slate)';
    const savedObs=inatObs[c.id]||c.obs||'';
    return`<div class="in-item ${cls}">
      <div class="in-top">
        <div class="in-av" style="background:${bgCv[c.cv]}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="var(--slate)" stroke-width="1.5"/><path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" stroke="var(--slate)" stroke-width="1.5" stroke-linecap="round"/></svg></div>
        <div class="in-info">
          <div class="in-nm">${c.nm} <span class="bdg b-c${c.cv}" style="margin-left:8px">Curva ${c.cv}</span></div>
          <div class="in-meta">${c.seg} — ${c.tel} — Ticket médio: R$ ${c.tk.toLocaleString('pt-BR')}</div>
        </div>
        <div class="in-dias">
          <div class="in-dias-n" style="color:${dColor}">${c.ld}</div>
          <div class="in-dias-l">dias sem pedido</div>
          <div><span class="in-pill ${pillCls}">${pLabel}</span></div>
        </div>
      </div>
      <div class="in-ai"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="9" stroke="var(--grn)" stroke-width="1.6"/><path d="M12 8v4l2.5 2.5" stroke="var(--grn)" stroke-width="1.6" stroke-linecap="round"/></svg>${c.tip}</div>
      <div style="margin-bottom:12px">
        <div class="in-obs-lbl">Observação do vendedor</div>
        <div class="in-obs-wrap">
          <textarea class="in-obs-ta" id="iobs-${c.id}" placeholder="Anotações: última ligação, motivo da inatividade, próximo passo..." onchange="saveObs(${c.id},this.value)" oninput="hideObsOk(${c.id})">${savedObs}</textarea>
          <button class="btn btn-gl btn-sm" style="align-self:flex-end;white-space:nowrap" onclick="saveObs(${c.id},document.getElementById('iobs-${c.id}').value);toast('Observação salva com sucesso')">Salvar</button>
        </div>
        <div class="in-obs-ok" id="iobs-ok-${c.id}">Observação salva com sucesso</div>
      </div>
      <div class="in-acts">
        <button class="btn btn-p btn-sm" onclick="selCid=${c.id};startOrder()">Criar Pedido</button>
        <button class="btn btn-s btn-sm" onclick="callCl(${c.id})">Ligar para ${c.nm.split(' ')[0]}</button>
        <button class="btn btn-gl btn-sm" onclick="sendWaReact(${c.id})">Enviar WhatsApp</button>
        <button class="btn btn-s btn-sm" onclick="addToRota(${c.id})">Incluir na Rota</button>
        <div class="in-pot">Potencial: <strong>R$ ${c.tk.toLocaleString('pt-BR',{minimumFractionDigits:2})}</strong></div>
      </div>
    </div>`;
  }).join('');
}

function filterInat(v){inatF=v;const s=document.getElementById('inat-sel');if(s)s.value=v;rInat();}
function saveObs(id,val){inatObs[id]=val;const c=CLIENTS.find(x=>x.id===id);if(c)c.obs=val;const el=document.getElementById('iobs-ok-'+id);if(el){el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2500);}}
function hideObsOk(id){const el=document.getElementById('iobs-ok-'+id);if(el)el.classList.remove('show');}

function sendWaReact(id){
  const c=CLIENTS.find(x=>x.id===id);if(!c)return;
  const msg=`Prezado(a) ${c.nm.split(' ')[0]},\n\nBom dia! Aqui é Gustavo da Mart Minas.\n\nFaz ${c.ld} dias que não tivemos a oportunidade de atendê-los e gostaria de saber se posso ajudar com algum pedido.\n\nTemos ótimas condições esta semana. Posso enviar uma cotação personalizada?\n\nMart Minas — Aqui você compra mais barato`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank');
}

function addToRota(id){
  const c=CLIENTS.find(x=>x.id===id);if(!c)return;
  if(ROTA.find(r=>r.cid===id)){toast(`${c.nm.split(' ')[0]} já está na rota de hoje`);return;}
  ROTA.push({cid:id,time:'17:00',goal:`Reativar — ${c.ld} dias sem pedido`,done:false,ord:null});
  toast(`${c.nm.split(' ')[0]} incluído na rota de hoje`);
}

// ══════════════════════════════════
// ROTAS
// ══════════════════════════════════
function rRotas(){
  const now=new Date();
  document.getElementById('rota-sub').textContent=now.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const done=ROTA.filter(r=>r.done).length;
  document.getElementById('rota-prog').textContent=`${done} de ${ROTA.length}`;
  document.getElementById('rt-tot').textContent=ROTA.length;
  document.getElementById('rt-done').textContent=done;
  const rO=ROTA.filter(r=>r.ord).length;
  const rV=ROTA.filter(r=>r.ord).reduce((s,r)=>{const o=ORDERS.find(x=>x.id===r.ord);return s+(o?.val||0);},0);
  document.getElementById('rt-ords').textContent=rO;
  document.getElementById('rt-val').textContent='R$ '+rV.toLocaleString('pt-BR',{minimumFractionDigits:2});
  document.getElementById('rota-tip').innerHTML=`<strong>Atacadão do Povo</strong> tem histórico de pedidos às segundas-feiras — chegar antes das 10h para garantir a negociação. <strong>Mercado Bom Preço</strong> está há ${CLIENTS.find(c=>c.id===2)?.ld||32} dias sem pedido: prioridade máxima hoje.`;
  document.getElementById('rota-list').innerHTML=ROTA.map((r,i)=>{
    const c=CLIENTS.find(x=>x.id===r.cid)||{nm:'—',addr:'—',ld:0};
    const col=r.done?'var(--grn)':c.ld>=30?'var(--red)':'var(--blu)';
    return`<div class="rt-item${r.done?' done':''}">
      <div class="rt-time">${r.time}</div>
      <div class="rt-dot" style="background:${col}"></div>
      <div class="rt-body"><div class="rt-nm">${c.nm}</div><div class="rt-sb">${c.addr} — ${r.goal}</div>${r.ord?`<div class="rt-tag">Pedido gerado: ${r.ord}</div>`:''}</div>
      ${!r.done?`<button class="btn btn-s btn-xs" onclick="checkIn(${i})">Check-in</button>`:''} 
      ${!r.done?`<button class="btn btn-p btn-xs" onclick="selCid=${c.id};startOrder()">Pedido</button>`:''}
    </div>`;
  }).join('');
}

function checkIn(i){ROTA[i].done=true;toast(`Check-in registrado: ${CLIENTS.find(c=>c.id===ROTA[i].cid)?.nm}`);rRotas();}
function optRota(){toast('IA otimizando rota por prioridade e distância...');}
function nextVisit(){const n=ROTA.find(r=>!r.done);if(!n){toast('Todas as visitas do dia foram concluídas');return;}toast(`Próxima visita: ${CLIENTS.find(c=>c.id===n.cid)?.nm} às ${n.time}`);}

// ══════════════════════════════════
// FINANCEIRO
// ══════════════════════════════════
function rFin(){
  const tot=RECV.reduce((s,r)=>s+r.val,0);
  const venc=RECV.filter(r=>r.st==='can').reduce((s,r)=>s+r.val,0);
  document.getElementById('fin-kpis').innerHTML=`
    <div class="kpi ac-g" style="cursor:default"><div class="kpi-top"><div class="kpi-ico ki-g"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="5" width="20" height="14" rx="2" stroke="var(--grn)" stroke-width="1.6"/><path d="M2 10h20M6 15h4" stroke="var(--grn)" stroke-width="1.6" stroke-linecap="round"/></svg></div><span class="kpi-badge kb-up">+ 9%</span></div><div class="kpi-val">R$ ${(tot/1000).toFixed(0)}k</div><div class="kpi-lbl">Recebíveis em aberto</div></div>
    <div class="kpi ac-b" style="cursor:default"><div class="kpi-top"><div class="kpi-ico ki-b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 14l3-4 3 2 3-5 3 3" stroke="var(--blu)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div><div class="kpi-val">18,4%</div><div class="kpi-lbl">Margem Bruta Média</div></div>
    <div class="kpi ac-r" style="cursor:default"><div class="kpi-top"><div class="kpi-ico ki-r"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="var(--red)" stroke-width="1.6"/><path d="M12 8v4" stroke="var(--red)" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="16" r="1" fill="var(--red)"/></svg></div></div><div class="kpi-val" style="color:var(--red)">R$ ${(venc/1000).toFixed(0)}k</div><div class="kpi-lbl">Vencidos e Inadimplentes</div></div>
    <div class="kpi ac-a" style="cursor:default"><div class="kpi-top"><div class="kpi-ico ki-a"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6" stroke="var(--amb)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div><div class="kpi-val">34d</div><div class="kpi-lbl">Prazo Médio Recebimento</div></div>`;
  document.getElementById('fin-recv').innerHTML=RECV.map(r=>{
    const vf=r.val.toLocaleString('pt-BR',{minimumFractionDigits:2});
    const stMap={pen:'Em aberto',con:'Confirmado',can:'Vencido'};
    return`<tr onclick="toast('Boleto ${r.ord} — R$ ${vf} — Vencimento: ${r.due}')">
      <td><strong>${r.cl}</strong></td><td>${r.due}</td>
      <td><strong>R$ ${vf}</strong></td>
      <td><span class="bdg ${SCLS[r.st]||'b-pen'}">${stMap[r.st]||r.st}</span></td>
      <td onclick="event.stopPropagation()"><button class="btn btn-gl btn-xs" onclick="quitarRecv('${r.ord}')">Quitar</button></td>
    </tr>`;
  }).join('');
  document.getElementById('fin-margin').innerHTML=[{l:'Bebidas',p:31,c:'var(--grn)'},{l:'Higiene',p:25,c:'var(--blu)'},{l:'Alimentos',p:22,c:'var(--grn-d)'},{l:'Limpeza',p:18,c:'var(--amb)'},{l:'Outros',p:14,c:'var(--muted)'}].map(m=>`<div class="mg-row"><div class="mg-lbl"><span>${m.l}</span><strong style="color:${m.c}">${m.p}%</strong></div><div class="mg-track"><div class="mg-fill" style="width:${m.p/35*100}%;background:${m.c}"></div></div></div>`).join('');
}

function quitarRecv(ord){const r=RECV.find(x=>x.ord===ord);if(r){r.st='del';toast(`Pagamento registrado — Pedido ${ord}`);}rFin();}

// ══════════════════════════════════
// ANÁLISE
// ══════════════════════════════════
async function rAnalise(){
  const pct=Math.round((PROFILE.fat/PROFILE.meta)*100);
  document.getElementById('an-totals').innerHTML=[
    {l:'Faturamento',v:`R$ ${(PROFILE.fat/1000).toFixed(0)}k`,tr:'+ 12,4%',up:true},
    {l:'Ticket Médio',v:'R$ 2.480',tr:'+ 4,1%',up:true},
    {l:'Pedidos',v:ORDERS.length,tr:'+ 8%',up:true},
    {l:'Margem Bruta',v:'18,4%',tr:'- 0,8pp',up:false},
    {l:'Meta Mensal',v:pct+'%',tr:pct>=100?'Atingida':'Em curso',up:pct>=100},
  ].map(k=>`<div class="card" style="cursor:default"><div style="padding:14px 16px"><div style="font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);margin-bottom:5px">${k.l}</div><div style="font-family:var(--font-h);font-size:21px;font-weight:700;margin-bottom:2px">${k.v}</div><div style="font-size:11px;font-weight:700;color:${k.up?'var(--grn)':'var(--red)'}">${k.tr}</div></div></div>`).join('');
  document.getElementById('an-grid').innerHTML=`
    <div class="card">
      <div class="card-hdr"><span class="card-title"><span class="card-ic ci-b"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M21.21 15.89A10 10 0 118 2.83" stroke="var(--blu)" stroke-width="1.6" stroke-linecap="round"/><path d="M22 12A10 10 0 0012 2v10z" fill="var(--blu)" opacity=".2" stroke="var(--blu)" stroke-width="1.6"/></svg></span>Curva ABC — Clientes</span></div>
      <div style="padding:14px 16px">
        <div class="donut-wrap">
          <svg class="donut-svg" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="35" fill="none" stroke="var(--brd)" stroke-width="14"/>
            <circle cx="50" cy="50" r="35" fill="none" stroke="var(--grn)" stroke-width="14" stroke-dasharray="80 140"/>
            <circle cx="50" cy="50" r="35" fill="none" stroke="var(--blu)" stroke-width="14" stroke-dasharray="42 140" stroke-dashoffset="-80"/>
            <circle cx="50" cy="50" r="35" fill="none" stroke="var(--amb)" stroke-width="14" stroke-dasharray="38 140" stroke-dashoffset="-122"/>
          </svg>
          <div>${[{l:'Curva A',c:'var(--grn)',v:CLIENTS.filter(c=>c.cv==='A').length,fat:'80%'},{l:'Curva B',c:'var(--blu)',v:CLIENTS.filter(c=>c.cv==='B').length,fat:'16%'},{l:'Curva C',c:'var(--amb)',v:CLIENTS.filter(c=>c.cv==='C').length,fat:'4%'}].map(d=>`<div class="lg-row"><div class="lg-dot" style="background:${d.c}"></div><span class="lg-lbl">${d.l}</span><span class="lg-val" style="color:${d.c}">${d.v} clientes — ${d.fat}</span></div>`).join('')}</div>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-hdr"><span class="card-title"><span class="card-ic ci-a"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="var(--amb)" stroke-width="1.5"/></svg></span>Faturamento por Categoria</span></div>
      <div style="padding:14px 16px">
        ${[{l:'Alimentos',v:'R$ 381k',p:45,c:'var(--grn)'},{l:'Limpeza',v:'R$ 254k',p:30,c:'var(--blu)'},{l:'Higiene',v:'R$ 127k',p:15,c:'var(--amb)'},{l:'Outros',v:'R$ 84k',p:10,c:'var(--muted)'}].map(d=>`<div class="mg-row"><div class="mg-lbl"><span>${d.l}</span><div><span style="color:var(--muted);margin-right:10px">${d.v}</span><strong style="color:${d.c}">${d.p}%</strong></div></div><div class="mg-track"><div class="mg-fill" style="width:${d.p*2}%;background:${d.c}"></div></div></div>`).join('')}
      </div>
    </div>
    <div class="ai-box an-full">
      <div class="ai-box-hdr">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" stroke="var(--grn)" stroke-width="1.6"/><path d="M12 8v4l2.5 2.5" stroke="var(--grn)" stroke-width="1.6" stroke-linecap="round"/></svg>
        <div><div style="font-family:var(--font-h);font-size:14px;font-weight:700">Análise Gerencial com Inteligência Artificial</div><div style="font-size:11.5px;color:var(--slate);margin-top:2px">Período: ${document.getElementById('an-period')?.value||'Abril 2025'} — Gerada automaticamente</div></div>
        <span class="ai-chip" style="margin-left:auto">IA</span>
      </div>
      <div class="ai-body" id="an-ai-txt"><div style="display:flex;align-items:center;gap:10px;color:var(--muted)"><div class="spinner"></div>Gerando análise inteligente...</div></div>
    </div>`;
  await sl(1500);
  const inat=CLIENTS.filter(c=>c.ld>=15);
  document.getElementById('an-ai-txt').innerHTML=`<strong>Resumo executivo:</strong> Abril apresenta <span class="ai-hl">crescimento de 12,4%</span> no faturamento (R$ ${(PROFILE.fat/1000).toFixed(0)}k), com meta em <span class="ai-hl">${pct}%</span>. Os ${CLIENTS.filter(c=>c.cv==='A').length} clientes Curva A respondem por 80% da receita.<br><br><strong>Alertas críticos:</strong> <span class="ai-warn">${inat.length} clientes inativos</span>, sendo ${inat.filter(c=>c.ld>=30).length} com mais de 30 dias sem pedido. Potencial de recuperação: <span class="ai-hl">R$ ${(inat.reduce((s,c)=>s+c.tk,0)/1000).toFixed(0)}k</span>. Margem bruta recuou 0,8 ponto percentual — verificar precificação da linha de limpeza.<br><br><strong>Recomendação:</strong> Priorizar contato com ${inat.filter(c=>c.cv!=='C').length} clientes inativos Curva A e B esta semana. Combo arroz, feijão e óleo tem 84% de aceitação — estratégia ideal para reativação.<div class="ai-tags"><span class="ai-tag at-g">Meta: ${pct}%</span><span class="ai-tag at-r">${inat.filter(c=>c.ld>=30).length} inativos urgentes</span><span class="ai-tag at-a">Margem em pressão</span><span class="ai-tag at-b">Combo para reativação</span></div>`;
}

async function runAnalysis(){toast('Atualizando análise com IA...');await sl(200);rAnalise();}

// ══════════════════════════════════
// IA CHAT
// ══════════════════════════════════
function rIA(){
  const msgs=document.getElementById('chat-msgs');
  if(msgs&&!msgs.innerHTML.trim())addBot(`Olá, ${PROFILE.nm.split(' ')[0]}. Sou o assistente comercial do Mart Minas.<br><br>Você tem <strong>${ORDERS.filter(o=>o.st==='pen').length} pedidos pendentes</strong> e <strong>${CLIENTS.filter(c=>c.ld>=15).length} clientes inativos</strong> que requerem atenção. Meta: <strong>${Math.round((PROFILE.fat/PROFILE.meta)*100)}%</strong>.<br><br>Como posso ajudar?`);
  const iaS=document.getElementById('ia-stats');
  if(iaS)iaS.innerHTML=`
    <div class="sum-row"><span>Clientes ativos</span><span><strong>${CLIENTS.length}</strong></span></div>
    <div class="sum-row"><span>Inativos</span><span><strong style="color:var(--red)">${CLIENTS.filter(c=>c.ld>=15).length}</strong></span></div>
    <div class="sum-row"><span>Meta mensal</span><span><strong style="color:var(--grn)">${Math.round((PROFILE.fat/PROFILE.meta)*100)}%</strong></span></div>
    <div class="sum-row"><span>Ticket médio</span><span><strong>R$ 2.480</strong></span></div>
    <div class="sum-row" style="border:none"><span>Comissão estimada</span><span><strong style="color:var(--grn)">R$ ${(PROFILE.fat*PROFILE.comm/100).toLocaleString('pt-BR',{minimumFractionDigits:2})}</strong></span></div>`;
  const iaP=document.getElementById('ia-prior');
  if(iaP)iaP.innerHTML=[
    {icon:'<path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.1 2.18 2 2 0 012.08 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.09 6.09l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="var(--red)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',bg:'var(--red-l)',nm:'Ligar para Mercado Bom Preço',sb:'32 dias sem pedido — Curva A'},
    {icon:'<path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="var(--amb)" stroke-width="1.5"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" stroke="var(--amb)" stroke-width="1.5" stroke-linecap="round"/>',bg:'var(--amb-l)',nm:'Repor Detergente Ypê 500ml',sb:'Estoque crítico — apenas 12 unidades'},
    {icon:'<circle cx="12" cy="12" r="9" stroke="var(--blu)" stroke-width="1.5"/><path d="M9 12l2 2 4-4" stroke="var(--blu)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',bg:'var(--blu-l)',nm:'Combo arroz, feijão e óleo',sb:'84% de aceitação esta semana'},
  ].map(a=>`<div class="ai-item"><div style="width:28px;height:28px;background:${a.bg};border-radius:var(--r);display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="13" height="13" viewBox="0 0 24 24" fill="none">${a.icon}</svg></div><div class="ai-i-info"><div class="ai-i-nm">${a.nm}</div><div class="ai-i-rs">${a.sb}</div></div></div>`).join('');
}

function addBot(html){const el=document.getElementById('chat-msgs');if(!el)return;el.innerHTML+=`<div class="msg-bot"><div class="bot-av">IA</div><div class="msg-bot-bbl">${html}</div></div>`;el.scrollTop=el.scrollHeight;}
function addUsr(txt){const el=document.getElementById('chat-msgs');if(!el)return;el.innerHTML+=`<div class="msg-usr"><div class="msg-usr-bbl">${txt}</div></div>`;el.scrollTop=el.scrollHeight;}

async function sendMsg(){
  const inp=document.getElementById('chat-inp');const msg=inp.value.trim();if(!msg)return;
  inp.value='';addUsr(msg);
  const lid='ld-'+Date.now();
  document.getElementById('chat-msgs').innerHTML+=`<div id="${lid}" class="msg-bot"><div class="bot-av">IA</div><div class="msg-bot-bbl"><div class="spinner"></div></div></div>`;
  document.getElementById('chat-msgs').scrollTop=99999;
  const getFb=()=>{
    const q=msg.toLowerCase(),inat=CLIENTS.filter(c=>c.ld>=15),pct=Math.round((PROFILE.fat/PROFILE.meta)*100);
    if(q.includes('inativo')||q.includes('churn'))return`<strong>${inat.length} clientes inativos</strong> identificados: ${inat.sort((a,b)=>b.ld-a.ld).slice(0,3).map(c=>`<strong>${c.nm.split(' ')[0]}</strong> (${c.ld} dias)`).join(', ')}. Potencial: <strong>R$ ${(inat.reduce((s,c)=>s+c.tk,0)/1000).toFixed(0)}k</strong>.`;
    if(q.includes('meta')||q.includes('faturament'))return`Meta em <strong>${pct}% ${pct>=100?'— Atingida':''}.</strong> R$ ${(PROFILE.fat/1000).toFixed(0)}k de R$ ${(PROFILE.meta/1000).toFixed(0)}k. Comissão estimada: <strong>R$ ${(PROFILE.fat*PROFILE.comm/100).toLocaleString('pt-BR',{minimumFractionDigits:2})}</strong>${pct>=100?' — bônus desbloqueado':''}.`;
    if(q.includes('carteira')||q.includes('cliente'))return`Carteira com <strong>${CLIENTS.length} clientes</strong>. Curva A: ${CLIENTS.filter(c=>c.cv==='A').length} (80% fat.), B: ${CLIENTS.filter(c=>c.cv==='B').length}, C: ${CLIENTS.filter(c=>c.cv==='C').length}. <strong style="color:var(--red)">${inat.length} inativos</strong> representam R$ ${(inat.reduce((s,c)=>s+c.tk,0)/1000).toFixed(0)}k em risco.`;
    if(q.includes('combo'))return`Combo recomendado: <strong>Arroz 5kg + Feijão 1kg + Óleo Soya 900ml</strong> com 5% de desconto. Taxa de aceitação de 84% esta semana. Ideal para reativação de clientes inativos.`;
    if(q.includes('ligar')||q.includes('contatar'))return`Prioridade de contato: 1) <strong>Mercado Bom Preço</strong> (32 dias, Curva A), 2) <strong>Mercearia do Zé</strong> (25 dias, Curva C), 3) <strong>Padaria Pão e Arte</strong> (21 dias, Curva B). Inicie pelo Curva A para maior impacto.`;
    return`Análise atual: meta <strong>${pct}%</strong>, ${inat.length} clientes inativos, ${ORDERS.filter(o=>o.st==='pen').length} pedidos pendentes. Posso detalhar inativos, metas, carteira, combos ou pedidos.`;
  };
  try{
    const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','anthropic-dangerous-direct-browser-allowed':'true'},body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:500,system:`Assistente comercial do Mart Minas (maior atacarejo de MG). Vendedor: ${PROFILE.nm}. ${CLIENTS.filter(c=>c.ld>=15).length} clientes inativos, meta ${Math.round((PROFILE.fat/PROFILE.meta)*100)}%. Responda em pt-BR, de forma direta e profissional. Sem emojis. Máx 3 parágrafos curtos.`,messages:[...chatHist,{role:'user',content:msg}]})});
    if(!res.ok)throw new Error('api');
    const data=await res.json();const txt=data.content.map(b=>b.text||'').join('');
    chatHist.push({role:'user',content:msg},{role:'assistant',content:txt});
    const el=document.getElementById(lid);if(el)el.querySelector('.msg-bot-bbl').innerHTML=txt.replace(/\n/g,'<br>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>');
  }catch{
    const reply=getFb();chatHist.push({role:'user',content:msg},{role:'assistant',content:reply});
    const el=document.getElementById(lid);if(el)el.querySelector('.msg-bot-bbl').innerHTML=reply;
  }
  document.getElementById('chat-msgs').scrollTop=99999;
}

function useQ(el){document.getElementById('chat-inp').value=el.textContent;sendMsg();}

// ══════════════════════════════════
// AGENDA
// ══════════════════════════════════
function rAgenda(){
  const now=new Date();
  document.getElementById('ag-date').textContent='Hoje: '+now.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const dotColor=a=>{
    if(a.done)return'var(--grn)';
    if(a.prio==='urgente')return'var(--red)';
    if(a.prio==='baixa')return'var(--muted)';
    if(a.type==='Ligação'||a.type==='Cobrança')return'var(--amb)';
    return'var(--blu)';
  };
  document.getElementById('ag-today').innerHTML=AGENDA.length?AGENDA.map((a,i)=>`
    <div class="ag-item${a.done?' done':''}">
      <div class="ag-time">${a.time}</div>
      <div class="ag-dot" style="background:${dotColor(a)}"></div>
      <div class="ag-body">
        <div class="ag-ttl">${a.type}${a.cl&&a.cl!=='Geral'?' — '+a.cl:''} ${a.prio==='urgente'?'<span style="background:var(--red-l);color:var(--red);font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:100px;margin-left:4px">Urgente</span>':''}</div>
        <div class="ag-sb">${a.note}</div>
      </div>
      ${!a.done?`
        <button class="btn btn-gl btn-xs" onclick="AGENDA[${i}].done=true;rAgenda();toast('Anotação concluída')">Concluir</button>
        <button class="btn btn-s btn-xs" onclick="AGENDA.splice(${i},1);rAgenda()">Remover</button>
      `:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="var(--grn)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
    </div>`).join('')
    :'<div style="padding:24px 16px;text-align:center;color:var(--muted);font-size:13px">Nenhuma anotação para hoje.<br><button class="btn btn-gl btn-sm" style="margin-top:10px" onclick="openModalAnotacao()">+ Criar anotação</button></div>';
  document.getElementById('ag-next').innerHTML=[
    {d:'Amanhã',t:'09:00',cl:'Atacadão do Povo',tp:'Visita',n:'Revisão de preços e nova linha de cafés'},
    {d:'Quinta-feira',t:'14:00',cl:'Empório Gourmet BH',tp:'Follow-up',n:'Enviar catálogo de cafés especiais'},
    {d:'Sexta-feira',t:'10:00',cl:'Distribuidora Noronha',tp:'Visita',n:'Apresentar linha de higiene pessoal'},
    {d:'Próxima segunda',t:'09:00',cl:'Sup. Bairro Novo',tp:'Pedido mensal',n:'Renovação e promoção'},
  ].map(a=>`<div class="ag-item"><div style="min-width:58px"><div style="font-size:9.5px;font-weight:700;color:var(--muted)">${a.d}</div><div class="ag-time" style="color:var(--ink)">${a.t}</div></div><div class="ag-dot" style="background:var(--blu)"></div><div class="ag-body"><div class="ag-ttl">${a.tp} — ${a.cl}</div><div class="ag-sb">${a.n}</div></div></div>`).join('');
}

function addAgEvt(){openModalAnotacao();}

function openModalAnotacao(){
  // Reset fields
  const tf=document.getElementById('an-time');if(tf)tf.value='09:00';
  const tyf=document.getElementById('an-type');if(tyf)tyf.value='Ligação';
  const cf=document.getElementById('an-client');if(cf)cf.value='';
  const nf=document.getElementById('an-note');if(nf)nf.value='';
  document.querySelectorAll('input[name="an-prio"]').forEach(r=>{r.checked=r.value==='normal';});
  const dd=document.getElementById('an-client-dd');if(dd)dd.style.display='none';
  openM('modal-anotacao');
  setTimeout(()=>{const tf2=document.getElementById('an-time');if(tf2)tf2.focus();},150);
}

function filterAnClient(q){
  const dd=document.getElementById('an-client-dd');if(!dd)return;
  if(!q.trim()){dd.style.display='none';return;}
  const found=CLIENTS.filter(c=>c.nm.toLowerCase().includes(q.toLowerCase())).slice(0,6);
  if(!found.length){dd.style.display='none';return;}
  dd.style.display='block';
  dd.innerHTML=found.map(c=>`<div style="padding:9px 12px;cursor:pointer;font-size:12.5px;border-bottom:1px solid var(--brd);transition:background .1s"
    onmouseenter="this.style.background='var(--grn-xl)'" onmouseleave="this.style.background=''"
    onmousedown="document.getElementById('an-client').value='${c.nm.replace(/'/g,"\\'")}';document.getElementById('an-client-dd').style.display='none'">
    <strong>${c.nm}</strong> <span style="color:var(--muted);font-size:11px">— ${c.seg}</span>
  </div>`).join('');
}

function saveAnotacao(){
  const time=document.getElementById('an-time')?.value||'09:00';
  const type=document.getElementById('an-type')?.value||'Lembrete';
  const client=document.getElementById('an-client')?.value.trim()||'';
  const note=document.getElementById('an-note')?.value.trim()||'';
  const prio=document.querySelector('input[name="an-prio"]:checked')?.value||'normal';
  if(!note){
    const nf=document.getElementById('an-note');if(nf){nf.focus();nf.style.borderColor='var(--red)';}
    toast('Preencha a anotação antes de salvar.');
    setTimeout(()=>{const nf2=document.getElementById('an-note');if(nf2)nf2.style.borderColor='';},2000);
    return;
  }
  AGENDA.push({time,cl:client||'Geral',type,note,done:false,prio});
  // Sort by time
  AGENDA.sort((a,b)=>a.time.localeCompare(b.time));
  closeM('modal-anotacao');
  rAgenda();
  toast(`Anotação salva: ${type}${client?' — '+client.split(' ')[0]:''} às ${time}`);
}

// ══════════════════════════════════
// METAS
// ══════════════════════════════════
function rMetas(){
  const pct=Math.round((PROFILE.fat/PROFILE.meta)*100),comm=PROFILE.fat*PROFILE.comm/100,bonus=pct>=100?PROFILE.fat*0.005:0;
  document.getElementById('meta-kpis').innerHTML=`
    <div class="kpi ac-g" style="cursor:default"><div class="kpi-top"><div class="kpi-ico ki-g"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="var(--grn)" stroke-width="1.6"/><circle cx="12" cy="12" r="5" stroke="var(--grn)" stroke-width="1.6"/><circle cx="12" cy="12" r="1.5" fill="var(--grn)"/></svg></div><span class="kpi-badge ${pct>=100?'kb-up':'kb-dn'}">${pct}%</span></div><div class="kpi-val">R$ ${(PROFILE.fat/1000).toFixed(0)}k</div><div class="kpi-lbl">Faturado vs Meta R$ ${(PROFILE.meta/1000).toFixed(0)}k</div></div>
    <div class="kpi ac-a" style="cursor:default"><div class="kpi-top"><div class="kpi-ico ki-a"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6" stroke="var(--amb)" stroke-width="1.8" stroke-linecap="round"/></svg></div></div><div class="kpi-val">R$ ${((comm+bonus)/1000).toFixed(1)}k</div><div class="kpi-lbl">Comissão Estimada${pct>=100?' + Bônus':''}</div></div>
    <div class="kpi ac-b" style="cursor:default"><div class="kpi-top"><div class="kpi-ico ki-b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="var(--blu)" stroke-width="1.6"/><rect x="9" y="3" width="6" height="4" rx="1" stroke="var(--blu)" stroke-width="1.6"/></svg></div></div><div class="kpi-val">${ORDERS.filter(o=>o.st!=='can').length}</div><div class="kpi-lbl">Pedidos Válidos no Mês</div></div>`;
  document.getElementById('meta-panels').innerHTML=`
    <div class="card">
      <div class="card-hdr"><span class="card-title"><span class="card-ic ci-g"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 14l3-4 3 2 3-5 3 3" stroke="var(--grn)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Progresso da Meta</span></div>
      <div style="padding:16px 18px">
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>Meta mensal</span><strong>R$ ${(PROFILE.meta/1000).toFixed(0)}k</strong></div>
        <div class="prog-track"><div class="prog-fill" style="width:${Math.min(100,pct)}%;background:linear-gradient(90deg,var(--grn),var(--grn-d))"></div></div>
        <div style="font-size:12px;color:var(--grn);margin-top:5px;font-weight:700">${pct}% ${pct>=100?'— Meta superada':'— Faltam R$ '+((PROFILE.meta-PROFILE.fat)/1000).toFixed(1)+'k'}</div>
        <div style="margin-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${ORDERS.filter(o=>o.st!=='can').slice(0,6).map(o=>`<div style="background:var(--bg);border:1px solid var(--brd);border-radius:var(--rl);padding:8px 10px"><div style="font-size:10px;color:var(--muted)">${o.id}</div><div style="font-size:13px;font-weight:700">R$ ${o.val.toLocaleString('pt-BR',{minimumFractionDigits:2})}</div><div style="font-size:10px;color:var(--slate)">${o.cl.split(' ')[0]}</div></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-hdr"><span class="card-title"><span class="card-ic ci-a"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6" stroke="var(--amb)" stroke-width="1.8" stroke-linecap="round"/></svg></span>Detalhamento da Comissão</span></div>
      <div style="padding:16px 18px">
        <div class="sum-row"><span>Faturamento total</span><span>R$ ${PROFILE.fat.toLocaleString('pt-BR',{minimumFractionDigits:2})}</span></div>
        <div class="sum-row"><span>Taxa de comissão</span><span>${PROFILE.comm}%</span></div>
        <div class="sum-row"><span>Comissão base</span><span style="font-weight:700">R$ ${comm.toLocaleString('pt-BR',{minimumFractionDigits:2})}</span></div>
        ${pct>=100?`<div class="sum-row"><span>Bônus por meta atingida (+0,5%)</span><span style="color:var(--grn);font-weight:700">+ R$ ${bonus.toLocaleString('pt-BR',{minimumFractionDigits:2})}</span></div>`:'<div class="sum-row"><span>Bônus de meta (acima de 100%)</span><span style="color:var(--muted)">Não desbloqueado</span></div>'}
        <div class="sum-total"><span>Total Estimado</span><span>R$ ${(comm+bonus).toLocaleString('pt-BR',{minimumFractionDigits:2})}</span></div>
        <div style="background:var(--grn-xl);border:1px solid rgba(30,107,52,.15);border-radius:var(--rl);padding:11px 13px;margin-top:14px;font-size:12.5px;color:var(--grn-d)">Com crescimento de 12,4% ao mês você está no caminho para superar a meta de R$ ${Math.round((PROFILE.meta*1.1)/1000).toFixed(0)}k no próximo mês.</div>
      </div>
    </div>`;
}

// ══════════════════════════════════
// PERFIL
// ══════════════════════════════════
function rPerfil(){
  const av=document.getElementById('pf-av');if(av)av.textContent=PROFILE.nm.split(' ').map(n=>n[0]).slice(0,2).join('');
  const nm=document.getElementById('pf-nm-display');if(nm)nm.textContent=PROFILE.nm;
  document.getElementById('pf-name').value=PROFILE.nm;
  document.getElementById('pf-email').value=PROFILE.email;
  document.getElementById('pf-tel').value=PROFILE.tel;
  document.getElementById('pf-meta').value=PROFILE.meta;
  document.getElementById('pf-comm').value=PROFILE.comm;
  document.getElementById('pf-region').value=PROFILE.region;
}

function savePerfil(){
  PROFILE.nm=document.getElementById('pf-name').value||PROFILE.nm;
  PROFILE.email=document.getElementById('pf-email').value||PROFILE.email;
  PROFILE.tel=document.getElementById('pf-tel').value||PROFILE.tel;
  PROFILE.meta=parseFloat(document.getElementById('pf-meta').value)||PROFILE.meta;
  PROFILE.comm=parseFloat(document.getElementById('pf-comm').value)||PROFILE.comm;
  PROFILE.region=document.getElementById('pf-region').value||PROFILE.region;
  rPerfil();updateSB();rDash();toast('Perfil atualizado com sucesso');
}

// ══════════════════════════════════
// NOTIFICATIONS
// ══════════════════════════════════
function buildNotif(){
  const p=document.getElementById('notif-panel');if(!p)return;
  p.innerHTML=`<div class="np-hdr">Notificações<button class="btn btn-gl btn-xs" onclick="NOTIFS.length=0;buildNotif();toast('Notificações removidas')">Limpar</button></div>
  ${NOTIFS.map((n,i)=>`<div class="np-item" onclick="nfn${i}();closeNotif()"><div class="np-ic" style="background:${n.bg}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="var(--slate)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div><div class="np-ttl">${n.ttl}</div><div class="np-sb">${n.sb}</div><div class="np-tm">${n.tm} atrás</div></div></div>`).join('')}`;
  NOTIFS.forEach((n,i)=>window[`nfn${i}`]=n.fn);
  const d=document.getElementById('notif-dot');if(d)d.style.display=NOTIFS.length?'block':'none';
}

function toggleNotif(){document.getElementById('notif-panel').classList.toggle('open');}
function closeNotif(){const p=document.getElementById('notif-panel');if(p)p.classList.remove('open');}

// ══════════════════════════════════
// GLOBAL SEARCH
// ══════════════════════════════════
let gsT;
function globalSearch(q){
  clearTimeout(gsT);const dd=document.getElementById('g-dd');
  if(!q.trim()){dd.classList.remove('open');return;}
  gsT=setTimeout(()=>{
    const res=[];
    CLIENTS.filter(c=>c.nm.toLowerCase().includes(q.toLowerCase())).slice(0,3).forEach(c=>res.push({cat:'Cliente',nm:c.nm,sb:`${c.seg} — Curva ${c.cv}`,fn:()=>openClDtl(c.id)}));
    ORDERS.filter(o=>o.id.toLowerCase().includes(q.toLowerCase())||o.cl.toLowerCase().includes(q.toLowerCase())).slice(0,3).forEach(o=>res.push({cat:'Pedido',nm:`${o.id} — ${o.cl}`,sb:`R$ ${o.val.toLocaleString('pt-BR',{minimumFractionDigits:2})} — ${SLBL[o.st]}`,fn:()=>openOrdDtl(o.id)}));
    PRODS.filter(p=>p.nm.toLowerCase().includes(q.toLowerCase())||p.sku.toLowerCase().includes(q.toLowerCase())).slice(0,3).forEach(p=>res.push({cat:'Produto',nm:p.nm,sb:`${p.sku} — R$ ${p.pr.toFixed(2)} — ${p.cat}`,fn:()=>toast('Produto: '+p.nm)}));
    if(!res.length){dd.classList.remove('open');return;}
    dd.innerHTML=res.map((r,i)=>`<div class="tb-search-ddi" onmousedown="gsr${i}()"><div class="tb-search-ddi-cat">${r.cat}</div><div class="tb-search-ddi-name">${r.nm}</div><div class="tb-search-ddi-sub">${r.sb}</div></div>`).join('');
    res.forEach((r,i)=>window[`gsr${i}`]=()=>{document.getElementById('g-search').value='';dd.classList.remove('open');r.fn();});
    dd.classList.add('open');
  },200);
}

// ══════════════════════════════════
// MODALS
// ══════════════════════════════════
function openM(id){document.getElementById(id).classList.add('open');}
function closeM(id){document.getElementById(id).classList.remove('open');}
document.addEventListener('click',e=>{
  if(!e.target.closest('#notif-panel')&&!e.target.closest('#notif-btn'))closeNotif();
  if(e.target.classList.contains('modal-ov'))e.target.classList.remove('open');
  if(!e.target.closest('#an-client')&&!e.target.closest('#an-client-dd')){const dd=document.getElementById('an-client-dd');if(dd)dd.style.display='none';}
});

// ══════════════════════════════════
// UTILS
// ══════════════════════════════════
let toastT;
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2800);}
function sl(ms){return new Promise(r=>setTimeout(r,ms));}

// ══════════════════════════════════
// INIT
// ══════════════════════════════════
(function(){
  try{
    const now=new Date();
    document.getElementById('tb-date-el').textContent=now.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    rDash();buildNotif();
    setTimeout(()=>{rObCl();loadAIRecs();},120);
  }catch(e){console.error('Erro na inicialização:',e);}
})();