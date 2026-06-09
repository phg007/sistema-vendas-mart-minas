// ════ CLIENT PICKER ════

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

function pickCl(id){selCid=id;closeM('modal-selcl');rObCl();loadAIRecs();toast('Cliente selecionado: '+(api.clients.get(id)?.nm||''));}

// ══════════════════════════════════
// CLIENTS
// ══════════════════════════════════

// ════ CLIENTS ════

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
  api.clients.create({
    nm,
    doc: document.getElementById('nc-doc')?.value,
    cv:  document.getElementById('nc-crv')?.value,
    seg: document.getElementById('nc-seg')?.value,
    cred:parseFloat(document.getElementById('nc-cred')?.value),
    addr:document.getElementById('nc-addr')?.value,
    tel: document.getElementById('nc-tel')?.value,
  });
  closeM('modal-newcl');rClients();document.getElementById('cl-total').textContent=api.clients.list().length;
  toast(`Cliente cadastrado com sucesso`);
}

// ══════════════════════════════════
// INATIVOS
// ══════════════════════════════════
