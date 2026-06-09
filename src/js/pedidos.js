// ════ ORDER BUILDER ════

function startOrder(){go('pedidos');setTimeout(()=>{const t=document.querySelector('#pg-pedidos .tab-btn');ptab('novo',t);},60);}

function ptab(nm,el){
  ['novo','lista','ia'].forEach(n=>{const t=document.getElementById('tab-'+n);if(t)t.style.display='none';});
  const pg=document.getElementById('pg-pedidos');
  if(pg)pg.querySelectorAll('.tab-btn').forEach(t=>t.classList.remove('on'));
  const t=document.getElementById('tab-'+nm);if(t)t.style.display='block';
  if(el)el.classList.add('on');
  else if(pg){const tabs=pg.querySelectorAll('.tab-btn');const idx={novo:0,lista:1,ia:2}[nm];if(tabs[idx])tabs[idx].classList.add('on');}
  if(nm==='lista')rOrdList();
  if(nm==='novo')setTimeout(()=>{rObCl();populateLojas();loadAIRecs();rOI();},40);
  if(nm==='ia')iaReset();
}

// ══════════════════════════════════════
// IA IMPORT — STATE
// ══════════════════════════════════════

// ════ ORDER LIST ════

function rOrdList(){
  const all=api.orders.list();
  const s=document.getElementById('ped-sub');if(s)s.textContent=`${all.length} pedidos no mês — ${api.stats.ordersPending()} pendentes de confirmação`;
  rOrdsTable('ord-tbody',all);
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
  const o=api.orders.get(id);if(!o)return;
  const sub=o.items.reduce((s,i)=>{const p=api.products.get(i.sku)||{pr:0};return s+(p.pr*i.qty);},0);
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
    <tbody>${o.items.map(it=>{const p=api.products.get(it.sku)||{pr:0,nm:it.sku,un:'un'};return`<tr><td><strong>${p.nm}</strong></td><td>${it.qty}</td><td>R$ ${p.pr.toFixed(2)}/${p.un}</td><td><strong>R$ ${(p.pr*it.qty).toLocaleString('pt-BR',{minimumFractionDigits:2})}</strong></td></tr>`;}).join('')}</tbody></table>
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
  const o=api.orders.advance(id);if(!o)return;
  toast(`Pedido ${id}: ${SLBL[o.st]}`);rOrdList();
  const b=document.getElementById('bdg-ped');if(b)b.textContent=api.stats.ordersPending();
}

function cancelOrd(id){
  const o=api.orders.get(id);if(!o)return;
  if(o.st==='del'){toast('Pedido já faturado, não é possível cancelar');return;}
  api.orders.cancel(id);closeM('modal-ord');toast(`Pedido ${id} cancelado`);rOrdList();
  const b=document.getElementById('bdg-ped');if(b)b.textContent=api.stats.ordersPending();
}

// ══════════════════════════════════
// CLIENT PICKER
// ══════════════════════════════════
