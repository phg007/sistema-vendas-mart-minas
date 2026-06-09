// ════ NOTIFICATIONS ════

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

// ════ GLOBAL SEARCH ════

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

// ════ MODALS ════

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

// ════ UTILS ════

let toastT;
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2800);}
function sl(ms){return new Promise(r=>setTimeout(r,ms));}

// ── Controle de acesso por role ──
// Ponto único de checagem — use em cada botão/ação restrita.
function can(action){
  const allow=PERMISSIONS[action];
  if(!allow)return true;
  return allow.includes(PROFILE.role||'vendedor');
}
function denyRole(msg){toast(msg||'Ação restrita — sem permissão para seu perfil');}

// ── Embalagens por produto ──
// Caixa: 12 a 24 unidades (varia por item)
// Conjunto: 2 a 5 unidades (varia por item)
// Arroz e Feijão: usam Fardo de 10 unidades
const PACK_LBL = {un:'Unidade', cx:'Caixa', cj:'Conjunto', fd:'Fardo'};
function getPacks(p){
  if(!p||!p.sku)return {};
  const pre=p.sku.slice(0,3);
  if(pre==='ARR'||pre==='FEI')return {fd:10};
  if(p.cat==='Bebidas')return {cx:12,cj:4};
  if(p.cat==='Alimentos'){
    if(pre==='OLE'||pre==='LEI'||pre==='MOL')return {cx:12,cj:6};
    if(pre==='CAF')return {cx:20,cj:5};
    if(pre==='ACU')return {cx:12,cj:3};
    return {cx:12,cj:4};
  }
  if(p.cat==='Limpeza')return {cx:12,cj:4};
  if(p.cat==='Higiene'){
    if(pre==='PAP')return {cx:12,cj:3};
    if(pre==='SAB'||pre==='CRE')return {cx:24,cj:5};
    return {cx:12,cj:4};
  }
  if(p.cat==='Padaria')return {cx:20,cj:5};
  if(p.cat==='Bazar')return {cx:24,cj:3};
  if(p.cat==='Pet')return {cx:2};
  return {cx:12,cj:3};
}
function packMul(p,key){if(key==='un')return 1;const ps=getPacks(p);return ps[key]||1;}

// ══════════════════════════════════
// INIT
// ══════════════════════════════════

// ════ INIT ════
// Chamado pelo bootloader (index.html) e pelo build (public/index.html)
// após TODOS os scripts de dados + UI terem carregado.
function bootApp(){
  try{
    const now=new Date();
    const d=document.getElementById('tb-date-el');
    if(d)d.textContent=now.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    rDash();buildNotif();syncNav();
    setTimeout(()=>{rObCl();populateLojas();loadAIRecs();},120);
  }catch(e){console.error('Erro na inicialização:',e);}
}
