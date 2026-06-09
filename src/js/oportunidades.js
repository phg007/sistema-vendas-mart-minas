// ════ OPORTUNIDADES (LEADS) ════

let opF = '';

function rOportunidades(){
  const all = api.leads.list();
  let list = all.slice();
  if(opF === 'landing' || opF === 'cnae') list = list.filter(l => l.origem === opF);
  else if(opF) list = list.filter(l => l.status === opF);

  list.sort((a,b) => {
    const order = {novo:0, contato:1, concluido:2, descartado:3};
    if(order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
    return (a.distKm||0) - (b.distKm||0);
  });

  const total = all.length;
  const novos = api.leads.countByStatus('novo');
  const emCont = api.leads.countByStatus('contato');
  const concl = api.leads.countByStatus('concluido');
  const landing = all.filter(l => l.origem === 'landing').length;
  const cnae = all.filter(l => l.origem === 'cnae').length;

  const sub = document.getElementById('op-sub');
  if(sub) sub.textContent = `${total} oportunidades — ${landing} da landing page, ${cnae} mapeadas por CNAE/região`;

  document.getElementById('op-kpis').innerHTML = `
    <div class="kpi ac-b" onclick="filterLeads('novo')" style="cursor:pointer">
      <div class="kpi-top"><div class="kpi-ico ki-b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M2 12h20" stroke="var(--blu)" stroke-width="1.8" stroke-linecap="round"/></svg></div></div>
      <div class="kpi-val" style="color:var(--blu)">${novos}</div>
      <div class="kpi-lbl">Novos leads</div>
      <div class="kpi-meta">Aguardando primeiro contato</div>
    </div>
    <div class="kpi ac-a" onclick="filterLeads('contato')" style="cursor:pointer">
      <div class="kpi-top"><div class="kpi-ico ki-a"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.1 2.18 2 2 0 012.08 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.09 6.09l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="var(--amb)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>
      <div class="kpi-val" style="color:var(--amb)">${emCont}</div>
      <div class="kpi-lbl">Em contato</div>
      <div class="kpi-meta">Conversas em andamento</div>
    </div>
    <div class="kpi ac-g" onclick="filterLeads('concluido')" style="cursor:pointer">
      <div class="kpi-top"><div class="kpi-ico ki-g"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="var(--grn)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>
      <div class="kpi-val" style="color:var(--grn)">${concl}</div>
      <div class="kpi-lbl">Concluídos</div>
      <div class="kpi-meta">Atendimento finalizado</div>
    </div>
    <div class="kpi" onclick="filterLeads('')" style="cursor:pointer">
      <div class="kpi-top"><div class="kpi-ico" style="background:var(--bg);border:1px solid var(--brd)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="var(--ink)" stroke-width="1.6"/><circle cx="12" cy="10" r="3" stroke="var(--ink)" stroke-width="1.6"/></svg></div></div>
      <div class="kpi-val">${total}</div>
      <div class="kpi-lbl">Total de oportunidades</div>
      <div class="kpi-meta">${landing} landing — ${cnae} CNAE/região</div>
    </div>`;

  if(!list.length){
    document.getElementById('op-list').innerHTML = '<div class="empty" style="padding:40px"><div class="empty-ic"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" opacity=".3"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="var(--ink)" stroke-width="1.8"/></svg></div><div class="empty-tx">Nenhuma oportunidade neste filtro</div></div>';
    return;
  }

  document.getElementById('op-list').innerHTML = list.map(l => rLeadCard(l)).join('');
}

function rLeadCard(l){
  const statusMap = {
    novo:      {lbl:'Novo',       pillStyle:'background:var(--blu-l);color:var(--blu)', color:'var(--blu)'},
    contato:   {lbl:'Em contato', pillStyle:'background:var(--amb-l);color:var(--amb)', color:'var(--amb)'},
    concluido: {lbl:'Concluído',  pillStyle:'background:var(--grn-l);color:var(--grn-d)', color:'var(--grn)'},
    descartado:{lbl:'Descartado', pillStyle:'background:var(--red-l);color:var(--red)', color:'var(--red)'},
  };
  const s = statusMap[l.status] || statusMap.novo;
  const origemMap = {
    landing:{lbl:'Landing Page', bg:'var(--blu-l)', color:'var(--blu)'},
    cnae:   {lbl:'CNAE / Região', bg:'var(--grn-l)', color:'var(--grn-d)'},
  };
  const o = origemMap[l.origem] || origemMap.cnae;
  const endFull = `${l.logradouro}, ${l.numero} — ${l.bairro}, ${l.cidade}/${l.uf}`;
  const tel = l.telefone || '—';
  const telDigits = (tel.match(/\d/g)||[]).join('');

  return `<div class="in-item" id="lead-${l.id}" style="border-left-color:${s.color}">
    <div class="in-top">
      <div class="in-av" style="background:${o.bg}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-7h6v7" stroke="${o.color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="in-info">
        <div class="in-nm">${l.nmFantasia}
          <span class="bdg" style="margin-left:8px;background:${o.bg};color:${o.color}">${o.lbl}</span>
          <span class="in-pill" style="margin-left:6px;${s.pillStyle}">${s.lbl}</span>
        </div>
        <div class="in-meta" style="margin-top:3px">${l.razaoSocial}</div>
        <div class="in-meta">CNPJ: ${l.cnpj} — Tel: ${tel}</div>
        <div class="in-meta">${endFull}</div>
        <div class="in-meta" style="font-size:11px;color:var(--muted);margin-top:2px">${l.cnae}</div>
      </div>
      <div class="in-dias" style="text-align:right">
        <div class="in-dias-n" style="color:${s.color};font-size:15px;font-weight:800">${l.distKm} km</div>
        <div class="in-dias-l">Loja ${l.lojaProx}</div>
        <div class="in-dias-l" style="margin-top:4px">Criado ${l.dtCriado}</div>
      </div>
    </div>

    ${l.resultado ? `<div class="in-ai" style="background:var(--grn-xl);color:var(--grn-d)"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;margin-top:1px"><path d="M5 13l4 4L19 7" stroke="var(--grn-d)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Resultado: <strong>${l.resultado}</strong>${l.dtConcluido?` — ${l.dtConcluido}`:''}</div>` : ''}

    <div style="margin-bottom:12px">
      <div class="in-obs-lbl">Observação do vendedor</div>
      <div class="in-obs-wrap">
        <textarea class="in-obs-ta" id="lobs-${l.id}" placeholder="Anotações do contato: quem atendeu, interesse, próximo passo, horário preferido..." onchange="saveLeadObs(${l.id},this.value)">${l.obs||''}</textarea>
        <button class="btn btn-gl btn-sm" style="align-self:flex-end;white-space:nowrap" onclick="saveLeadObs(${l.id},document.getElementById('lobs-${l.id}').value);toast('Observação salva')">Salvar</button>
      </div>
    </div>

    <div class="in-acts">
      ${l.status !== 'concluido' && l.status !== 'descartado' ? `
        <button class="btn btn-p btn-sm" onclick="concludeLead(${l.id})">Marcar como concluído</button>
        <button class="btn btn-s btn-sm" onclick="callLead('${telDigits}')">Ligar</button>
        <button class="btn btn-gl btn-sm" onclick="waLead(${l.id})">WhatsApp</button>
        <button class="btn btn-gl btn-sm" onclick="discardLead(${l.id})" style="color:var(--red);margin-left:auto">Descartar</button>
      ` : `
        <button class="btn btn-gl btn-sm" onclick="reopenLead(${l.id})">Reabrir atendimento</button>
      `}
    </div>
  </div>`;
}

function filterLeads(v){
  opF = v;
  const sel = document.getElementById('op-sel');
  if(sel) sel.value = v;
  rOportunidades();
}

function saveLeadObs(id, val){
  api.leads.setObs(id, val);
  const b = document.getElementById('bdg-oport');
  if(b) b.textContent = api.leads.countByStatus('novo');
}

function concludeLead(id){
  const l = api.leads.get(id); if(!l) return;
  const resultado = prompt(`Resultado do atendimento para "${l.nmFantasia}":\n\nEx: Virou cliente, Sem interesse, Fechou com concorrente, Reagendar contato...`, 'Virou cliente');
  if(resultado === null) return;
  api.leads.setStatus(id, 'concluido', resultado.trim() || 'Concluído');
  toast(`Lead "${l.nmFantasia}" marcado como concluído`);
  rOportunidades();
  const b = document.getElementById('bdg-oport');
  if(b) b.textContent = api.leads.countByStatus('novo');
}

function discardLead(id){
  const l = api.leads.get(id); if(!l) return;
  const motivo = prompt(`Motivo do descarte de "${l.nmFantasia}":`, 'Sem fit comercial');
  if(motivo === null) return;
  api.leads.setStatus(id, 'descartado', motivo.trim() || 'Descartado');
  toast(`Lead "${l.nmFantasia}" descartado`);
  rOportunidades();
  const b = document.getElementById('bdg-oport');
  if(b) b.textContent = api.leads.countByStatus('novo');
}

function reopenLead(id){
  const l = api.leads.get(id); if(!l) return;
  api.leads.setStatus(id, 'contato');
  toast(`Atendimento de "${l.nmFantasia}" reaberto`);
  rOportunidades();
  const b = document.getElementById('bdg-oport');
  if(b) b.textContent = api.leads.countByStatus('novo');
}

function callLead(tel){
  if(!tel){toast('Telefone não cadastrado'); return;}
  window.open(`tel:+55${tel}`, '_self');
}

function waLead(id){
  const l = api.leads.get(id); if(!l) return;
  const tel = (l.telefone.match(/\d/g)||[]).join('');
  const msg = `Olá, aqui é ${PROFILE.nm.split(' ')[0]} da Mart Minas Atacado. Recebemos seu contato e queremos entender melhor como podemos atender a ${l.nmFantasia}.\n\nTemos condições diferenciadas para clientes CNPJ, além da comodidade de uma loja a apenas ${l.distKm} km de você. Posso preparar uma cotação personalizada com base nas suas necessidades.\n\nEstou aqui por você.`;
  window.open(`https://wa.me/55${tel}?text=${encodeURIComponent(msg)}`, '_blank');
}
