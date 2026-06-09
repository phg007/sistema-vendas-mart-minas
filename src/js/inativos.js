// ════ INATIVOS ════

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
        <div class="in-pot">Potencial: <strong>R$ ${c.tk.toLocaleString('pt-BR',{minimumFractionDigits:2})}</strong></div>
      </div>
    </div>`;
  }).join('');
}

function filterInat(v){inatF=v;const s=document.getElementById('inat-sel');if(s)s.value=v;rInat();}
function saveObs(id,val){inatObs[id]=val;api.clients.setObs(id,val);const el=document.getElementById('iobs-ok-'+id);if(el){el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2500);}}
function hideObsOk(id){const el=document.getElementById('iobs-ok-'+id);if(el)el.classList.remove('show');}

function sendWaReact(id){
  const c=CLIENTS.find(x=>x.id===id);if(!c)return;
  const msg=`Prezado(a) ${c.nm.split(' ')[0]},\n\nBom dia! Aqui é Gustavo da Mart Minas.\n\nFaz ${c.ld} dias que não tivemos a oportunidade de atendê-los e gostaria de saber se posso ajudar com algum pedido.\n\nTemos ótimas condições esta semana. Posso enviar uma cotação personalizada?\n\nMart Minas — Aqui você compra mais barato`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank');
}


// ══════════════════════════════════
// ROTAS
// ══════════════════════════════════
