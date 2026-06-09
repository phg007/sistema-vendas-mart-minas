// ════ AGENDA ════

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
  const itens=api.agenda.list();
  document.getElementById('ag-today').innerHTML=itens.length?itens.map((a,i)=>`
    <div class="ag-item${a.done?' done':''}">
      <div class="ag-time">${a.time}</div>
      <div class="ag-dot" style="background:${dotColor(a)}"></div>
      <div class="ag-body">
        <div class="ag-ttl">${a.type}${a.cl&&a.cl!=='Geral'?' — '+a.cl:''} ${a.prio==='urgente'?'<span style="background:var(--red-l);color:var(--red);font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:100px;margin-left:4px">Urgente</span>':''}</div>
        <div class="ag-sb">${a.note}</div>
      </div>
      ${!a.done?`
        <button class="btn btn-gl btn-xs" onclick="concluirAg(${i})">Concluir</button>
        <button class="btn btn-s btn-xs" onclick="removerAg(${i})">Remover</button>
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
  api.agenda.add({time, cl:client||'Geral', type, note, prio});
  closeM('modal-anotacao');
  rAgenda();
  toast(`Anotação salva: ${type}${client?' — '+client.split(' ')[0]:''} às ${time}`);
}

function concluirAg(i){api.agenda.setDone(i,true);rAgenda();toast('Anotação concluída');}
function removerAg(i){api.agenda.remove(i);rAgenda();}

// ══════════════════════════════════
// METAS
// ══════════════════════════════════
