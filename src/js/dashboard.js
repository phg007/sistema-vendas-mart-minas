// ════ DASHBOARD ════

function rDash(){
  const now=new Date(),h=now.getHours();
  document.getElementById('tb-date-el').textContent=now.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  document.getElementById('d-greeting').textContent=(h<12?'Bom dia':h<18?'Boa tarde':'Boa noite')+`, ${PROFILE.nm.split(' ')[0]}`;
  const inat=api.stats.inactiveClients();
  const mp=api.stats.metaProgress(),pct=mp.pct;
  const allOrders=api.orders.list(),validOrders=allOrders.filter(o=>o.st!=='can');
  document.getElementById('d-sub').textContent=`${inat.length} clientes inativos aguardam contato — Meta ${pct}% atingida`;
  document.getElementById('d-kpis').innerHTML=`
    <div class="kpi ac-g" onclick="go('analise')"><div class="kpi-top"><div class="kpi-ico ki-g"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="var(--grn)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><span class="kpi-badge kb-up">+ 12,4%</span></div><div class="kpi-val">R$ ${(PROFILE.fat/1000).toFixed(0)}k</div><div class="kpi-lbl">Faturamento do Mês</div><div class="kpi-meta">Meta: ${pct}% atingida</div></div>
    <div class="kpi ac-b" onclick="go('pedidos')"><div class="kpi-top"><div class="kpi-ico ki-b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="var(--blu)" stroke-width="1.8"/><rect x="9" y="3" width="6" height="4" rx="1" stroke="var(--blu)" stroke-width="1.8"/><path d="M9 12h6M9 16h4" stroke="var(--blu)" stroke-width="1.8" stroke-linecap="round"/></svg></div><span class="kpi-badge kb-up">+ 8%</span></div><div class="kpi-val">${allOrders.length}</div><div class="kpi-lbl">Pedidos no Mês</div><div class="kpi-meta">${api.stats.ordersPending()} pendentes de confirmação</div></div>
    <div class="kpi ac-g" onclick="go('clientes')"><div class="kpi-top"><div class="kpi-ico ki-g"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="4" stroke="var(--grn)" stroke-width="1.8"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke="var(--grn)" stroke-width="1.8" stroke-linecap="round"/><path d="M16 3.13a4 4 0 010 7.75" stroke="var(--grn)" stroke-width="1.8" stroke-linecap="round"/><path d="M21 21v-2a4 4 0 00-3-3.87" stroke="var(--grn)" stroke-width="1.8" stroke-linecap="round"/></svg></div><span class="kpi-badge kb-up">+ ${new Set(validOrders.map(o=>o.cid)).size} ativos</span></div><div class="kpi-val">${new Set(validOrders.map(o=>o.cid)).size}</div><div class="kpi-lbl">Clientes Atendidos</div><div class="kpi-meta">De ${api.clients.list().length} na carteira este mês</div></div>
    <div class="kpi ac-a" onclick="go('analise')"><div class="kpi-top"><div class="kpi-ico ki-a"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="var(--amb)" stroke-width="1.8"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" stroke="var(--amb)" stroke-width="1.8" stroke-linecap="round"/></svg></div><span class="kpi-badge kb-up">${api.products.list().length} itens</span></div><div class="kpi-val">${new Set(validOrders.flatMap(o=>o.items.map(i=>i.sku))).size}</div><div class="kpi-lbl">Mix de Itens Vendidos</div><div class="kpi-meta">Itens distintos no mês</div></div>`;
  const maxV=Math.max(...CHART.map(d=>d.v));
  document.getElementById('d-chart').innerHTML=CHART.map((d,i)=>{const h2=Math.round((d.v/maxV)*116),last=i===CHART.length-1;return`<div class="bc-wrap"><div class="bc-bar" style="height:${h2}px;background:${last?'var(--grn)':'var(--brd)'}"><div class="bc-tip">R$ ${d.v}k</div></div><div class="bc-lbl">${d.l}</div></div>`;}).join('');
  const top=[{nm:'Arroz Tio João 5kg',cat:'Alimentos',val:'R$ 8.463',p:100},{nm:'Papel Higiênico Neve',cat:'Higiene',val:'R$ 6.780',p:80},{nm:'Feijão Carioca 1kg',cat:'Alimentos',val:'R$ 4.992',p:59},{nm:'Óleo Soya 900ml',cat:'Alimentos',val:'R$ 3.890',p:46},{nm:'Café Pilão 500g',cat:'Alimentos',val:'R$ 2.587',p:30}];
  document.getElementById('d-top-prods').innerHTML=top.map((t,i)=>`<div class="mr-item"><div class="mr-rank${i<2?' gold':''}">${i+1}</div><div class="mr-info"><div class="mr-nm">${t.nm}</div><div class="mr-cat">${t.cat}</div></div><div class="mr-bar"><div class="mr-bt"><div class="mr-bf" style="width:${t.p}%"></div></div></div><div class="mr-val">${t.val}</div></div>`).join('');
  rOrdsTable('d-orders',allOrders.slice(0,5));
  const topInat=api.stats.inactiveClients().sort((a,b)=>b.ld-a.ld).slice(0,4);
  document.getElementById('d-inativos').innerHTML=topInat.map(c=>{
    const col=c.ld>=30?'var(--red)':c.ld>=20?'var(--amb)':'var(--slate)';
    return`<div style="display:flex;align-items:center;gap:10px;padding:11px 16px;border-bottom:1px solid var(--brd);cursor:pointer;transition:background .1s" onclick="go('inativos')" onmouseenter="this.style.background='var(--grn-xl)'" onmouseleave="this.style.background=''">
      <div style="width:38px;height:38px;border-radius:9px;background:var(--bg);border:1px solid var(--brd);display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="var(--slate)" stroke-width="1.6"/><path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" stroke="var(--slate)" stroke-width="1.6" stroke-linecap="round"/></svg></div>
      <div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.nm}</div><div style="font-size:11px;color:var(--slate)">${c.seg} — Curva ${c.cv}</div></div>
      <div style="text-align:right;flex-shrink:0"><div style="font-size:13px;font-weight:800;color:${col}">${c.ld}d</div><div style="font-size:10px;color:var(--muted)">sem pedido</div></div>
    </div>`;
  }).join('')||'<div class="empty" style="padding:22px 16px"><div class="empty-ic"><svg width="28" height="28" fill="none" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="var(--grn)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="empty-tx">Nenhum inativo no momento</div></div>';
  updateSB();
  const bp=document.getElementById('bdg-ped');if(bp)bp.textContent=api.stats.ordersPending();
  const bi=document.getElementById('bdg-inat');if(bi)bi.textContent=inat.length;
  const bo=document.getElementById('bdg-oport');if(bo)bo.textContent=api.leads.countByStatus('novo');
}

function updateSB(){
  const pct=Math.min(100,Math.round((PROFILE.fat/PROFILE.meta)*100));
  const sv=document.getElementById('sb-val');if(sv)sv.textContent=`R$ ${(PROFILE.fat/1000).toFixed(0)}k / R$ ${(PROFILE.meta/1000).toFixed(0)}k`;
  const sf=document.getElementById('sb-fill');if(sf)sf.style.width=pct+'%';
  const sp=document.getElementById('sb-pct');if(sp)sp.textContent=pct+'% da meta';
  const hn=document.getElementById('hdr-nm');if(hn)hn.textContent=PROFILE.nm;
  const ha=document.getElementById('hdr-av');if(ha)ha.textContent=PROFILE.nm[0];
  const hr=document.getElementById('hdr-role');if(hr)hr.textContent=ROLES[PROFILE.role]||'Vendedor';
}

// ══════════════════════════════════
// ORDER BUILDER
// ══════════════════════════════════
