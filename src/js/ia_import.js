// ════ IA IMPORT — STATE ════

let iaState={
  rawText:'',
  step:'idle', // idle | analyzing | ask_client | ask_items | ask_qty | ask_pay | done
  parsedItems:[],   // [{name,sku,qty,matched}]
  answers:{client:null,pay:null},
  queueIdx:0,       // which parsedItem we're confirming qty for
};

function iaReset(){
  iaState={rawText:'',step:'idle',parsedItems:[],answers:{client:null,pay:null},queueIdx:0};
  const ti=document.getElementById('ia-text-input');if(ti)ti.value='';
  const msgs=document.getElementById('ia-chat-msgs');
  if(msgs)msgs.innerHTML=`<div class="ia-bot-msg"><div class="ia-bot-bbl">Olá! Antes de enviar, selecione o <strong>cliente</strong> e a <strong>loja de faturamento</strong> ao lado. Depois, cole o texto da cotação — vou analisar e montar o pedido.</div></div>`;
  const ir=document.getElementById('ia-chat-input-row');if(ir)ir.style.display='none';
  const qo=document.getElementById('ia-quick-opts');if(qo)qo.style.display='none';
  const cr=document.getElementById('ia-confirm-row');if(cr)cr.style.display='none';
  ['ia-cli-search','ia-loja-search','ia-cli-sel','ia-loja-sel'].forEach(id=>{
    const el=document.getElementById(id); if(el) el.value='';
  });
  iaCloseDd('ia-cli-dd'); iaCloseDd('ia-loja-dd');
  iaCheckReady();
}

function iaCheckReady(){
  const c=document.getElementById('ia-cli-sel')?.value;
  const l=document.getElementById('ia-loja-sel')?.value;
  const b=document.getElementById('ia-start-btn');
  if(b){
    b.disabled=!(c&&l);
    b.title=b.disabled?'Selecione cliente e loja para habilitar':'';
  }
}

// ── Combobox: cliente (busca por nome/CNPJ) ──
function iaSearchCli(q, clearSel){
  if(clearSel){
    const hid=document.getElementById('ia-cli-sel'); if(hid) hid.value='';
    iaCheckReady();
  }
  const dd=document.getElementById('ia-cli-dd'); if(!dd) return;
  const term=(q||'').trim().toLowerCase();
  const all=api.clients.list();
  const hits=(term
    ? all.filter(c=>c.nm.toLowerCase().includes(term)||(c.doc||'').toLowerCase().includes(term))
    : all).slice(0,12);
  if(!hits.length){
    dd.innerHTML=`<div style="padding:12px 14px;font-size:12px;color:var(--muted)">Nenhum cliente encontrado</div>`;
  } else {
    dd.innerHTML=hits.map(c=>`<div class="pd-item" onmousedown="iaPickCli(${c.id})">
      <div style="flex:1;min-width:0">
        <div style="font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.nm}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:2px">${c.doc||'—'}${c.cid_mun?' — '+c.cid_mun:''}</div>
      </div>
    </div>`).join('');
  }
  dd.classList.add('open');
}

function iaPickCli(id){
  const c=api.clients.get(id); if(!c) return;
  const inp=document.getElementById('ia-cli-search'); if(inp) inp.value=c.nm;
  const hid=document.getElementById('ia-cli-sel');    if(hid) hid.value=String(id);
  iaCloseDd('ia-cli-dd'); iaCheckReady();
}

// ── Combobox: loja (busca por nº ou nome) ──
function iaSearchLoja(q, clearSel){
  if(clearSel){
    const hid=document.getElementById('ia-loja-sel'); if(hid) hid.value='';
    iaCheckReady();
  }
  const dd=document.getElementById('ia-loja-dd'); if(!dd) return;
  const term=(q||'').trim().toLowerCase();
  const all=api.stores.list();
  const hits=(term
    ? all.filter(l=>String(l.n).toLowerCase().includes(term)||(l.nm||'').toLowerCase().includes(term))
    : all).slice(0,20);
  if(!hits.length){
    dd.innerHTML=`<div style="padding:12px 14px;font-size:12px;color:var(--muted)">Nenhuma loja encontrada</div>`;
  } else {
    dd.innerHTML=hits.map(l=>`<div class="pd-item" onmousedown="iaPickLoja('${l.n}')">
      <div style="flex:1;min-width:0">
        <div style="font-size:12.5px;font-weight:600">${l.n} — ${l.nm}</div>
      </div>
    </div>`).join('');
  }
  dd.classList.add('open');
}

function iaPickLoja(n){
  const l=api.stores.get(n); if(!l) return;
  const inp=document.getElementById('ia-loja-search'); if(inp) inp.value=`${l.n} — ${l.nm}`;
  const hid=document.getElementById('ia-loja-sel');    if(hid) hid.value=String(l.n);
  iaCloseDd('ia-loja-dd'); iaCheckReady();
}

function iaCloseDd(id){const el=document.getElementById(id); if(el) el.classList.remove('open');}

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

// ── Main: start analysis (parser local) ──
function iaStartImport(){
  const cliSel=document.getElementById('ia-cli-sel');
  const lojaSel=document.getElementById('ia-loja-sel');
  const cliId=cliSel?parseInt(cliSel.value):0;
  const lojaN=lojaSel?lojaSel.value:'';
  if(!cliId){toast('Selecione o cliente antes de enviar a cotação.');if(cliSel)cliSel.focus();return;}
  if(!lojaN){toast('Selecione a loja de faturamento antes de enviar a cotação.');if(lojaSel)lojaSel.focus();return;}
  const cli=api.clients.get(cliId);
  if(!cli){toast('Cliente não encontrado.');return;}
  selCid=cliId; selLoja=lojaN;
  iaState.answers.client=cli;

  const textInp=document.getElementById('ia-text-input');
  const rawText=(textInp?textInp.value.trim():'');
  if(!rawText){toast('Cole o texto da cotação.');return;}

  iaState.rawText=rawText;
  iaBotMsg(`Cliente: <strong>${cli.nm}</strong> — Loja: <strong>${lojaN}</strong>`);
  const sb=document.getElementById('ia-start-btn');if(sb)sb.disabled=true;
  iaState.step='analyzing';
  iaFallbackParse(rawText);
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
  // Cliente já foi escolhido antes do envio — vai direto para condição de pagamento
  setTimeout(()=>{
    const cli=iaState.answers.client;
    iaBotMsg(`Pedido para <strong>${cli?cli.nm:'cliente selecionado'}</strong>. Qual a condição de pagamento?`);
    iaShowOpts(['À vista','28 dias','30/60 dias','Boleto 30 dias']);
    iaState.step='ask_pay';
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
  if(!selLoja){
    dd.classList.remove('open');
    const inp=document.getElementById('pd-input');if(inp)inp.value='';
    toast('Selecione a loja de faturamento antes de adicionar produtos');
    return;
  }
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
  if(!selLoja){toast('Selecione a loja de faturamento antes de adicionar produtos');return;}
  const p=PRODS.find(x=>x.sku===sku);if(!p)return;
  const ex=OI.find(x=>x.sku===sku);if(ex)ex.qty+=qty;else OI.push({...p,qty});
  const si=document.getElementById('pd-input');if(si)si.value='';
  const dd=document.getElementById('pd-dd');if(dd)dd.classList.remove('open');
  rOI();toast(`${p.nm} adicionado ao pedido`);
  refreshAIRecs();
}

// ── Loja de faturamento: multiplicador regional de preço ──
function lojaObj(){return LOJAS.find(l=>l.n===selLoja)||null;}
function lojaMul(){const l=lojaObj();return l?l.m:1;}

function populateLojas(){
  const sel=document.getElementById('ob-loja');if(!sel)return;
  sel.innerHTML='<option value="">— Selecione a loja —</option>'+
    LOJAS.map(l=>`<option value="${l.n}" ${selLoja===l.n?'selected':''}>${l.n} — ${l.nm}</option>`).join('');
  updateProdLock();
}

function setLoja(v){
  selLoja=v||'';
  updateProdLock();
  rOI();
}

function updateProdLock(){
  const inp=document.getElementById('pd-input');
  const card=document.getElementById('ob-loja-card');
  const empty=document.getElementById('ob-empty');
  if(inp){
    inp.disabled=!selLoja;
    inp.placeholder=selLoja?'Buscar produto por nome ou código...':'Selecione a loja de faturamento para liberar a busca';
    inp.style.opacity=selLoja?'':'.6';
    inp.style.cursor=selLoja?'':'not-allowed';
  }
  if(card){
    card.style.borderColor=selLoja?'var(--brd)':'var(--red)';
    card.style.boxShadow=selLoja?'':'0 6px 18px -8px rgba(200,16,46,.25)';
  }
  if(empty && !OI.length){
    const tx=empty.querySelector('.empty-tx');
    const sb=empty.querySelector('.empty-sb');
    if(tx)tx.textContent=selLoja?'Nenhum produto adicionado':'Selecione a loja antes de adicionar produtos';
    if(sb)sb.textContent=selLoja?'Busque acima ou aceite uma sugestão da IA':'A busca de produtos é liberada após escolher a loja de faturamento';
  }
}

function rOI(){
  const list=document.getElementById('ob-list'),empty=document.getElementById('ob-empty');
  const cntEl=document.getElementById('ob-cnt'),qb=document.getElementById('btn-quote');
  if(!list||!empty)return;
  const totalUn=OI.reduce((s,i)=>s+i.qty*packMul(i,i.pk||'un'),0);
  if(cntEl)cntEl.textContent=`${OI.length} ${OI.length===1?'item':'itens'} — ${totalUn} unidade${totalUn!==1?'s':''}`;
  if(qb)qb.disabled=OI.length===0||!selLoja;
  if(!OI.length){list.style.display='none';empty.style.display='';rSum();return;}
  empty.style.display='none';list.style.display='block';
  const lm=lojaMul();
  const acc=['#1e6b34','#1e40af','#b45309','#5b21b6','#0e7490','#9f1239','#92400e','#1e3a5f'];
  list.innerHTML=OI.map((it,i)=>{
    const pk=it.pk||'un';
    const mul=packMul(it,pk);
    const packs=getPacks(it);
    const opts=[`<option value="un" ${pk==='un'?'selected':''}>Unidade</option>`]
      .concat(Object.entries(packs).map(([k,v])=>`<option value="${k}" ${pk===k?'selected':''}>${PACK_LBL[k]} (${v}un)</option>`))
      .join('');
    const prAdj=it.pr*lm;
    const lineTotal=prAdj*it.qty*mul;
    const subLabel=pk==='un'
      ? `R$ ${prAdj.toFixed(2)} / un`
      : `${it.qty} × ${mul}un = ${it.qty*mul}un • R$ ${prAdj.toFixed(2)}/un`;
    return`<div class="ol-row">
    <div class="ol-acc" style="background:${acc[i%acc.length]}"></div>
    <div class="ol-info">
      <div class="ol-nm">${it.nm}</div>
      <div class="ol-sk">${it.sku} — ${subLabel}</div>
    </div>
    <div class="qty-c">
      <button class="qty-btn" onclick="chgOI(${i},-1)">&#8722;</button>
      <input class="qty-inp" type="number" min="1" value="${it.qty}" oninput="setOIQty(${i},this.value)" onblur="fixOIQty(${i},this)">
      <button class="qty-btn" onclick="chgOI(${i},1)">&#43;</button>
    </div>
    <select class="unit-sel" onchange="setOIUnit(${i},this.value)">${opts}</select>
    <div class="ol-pr">
      <div class="ol-tot">R$ ${lineTotal.toLocaleString('pt-BR',{minimumFractionDigits:2})}</div>
      <div class="ol-unit">${pk==='un'?'por unidade':PACK_LBL[pk]+' × '+mul}</div>
    </div>
    <button class="bic" onclick="rmOI(${i})" title="Remover">&#x2715;</button>
  </div>`;
  }).join('');
  rSum();
}

function chgOI(i,d){OI[i].qty=Math.max(1,OI[i].qty+d);rOI();}
function setOIQty(i,v){const n=parseInt(v);if(!isNaN(n)&&n>=1){OI[i].qty=n;rSum();const l=document.getElementById('ob-cnt');if(l){const cnt=OI.reduce((s,x)=>s+x.qty,0);l.textContent=`${OI.length} ${OI.length===1?'item':'itens'} — ${cnt} unidade${cnt!==1?'s':''}`;}};}
function fixOIQty(i,el){if(!el.value||parseInt(el.value)<1){OI[i].qty=1;el.value=1;rSum();}}
function setOIUnit(i,v){OI[i].pk=v;OI[i].selectedUnit=PACK_LBL[v]||v;rOI();}
function rmOI(i){OI.splice(i,1);rOI();refreshAIRecs();toast('Item removido do pedido');}

function setDisc(pct,el){
  document.querySelectorAll('.disc-sel .dc-btn').forEach(b=>b.classList.remove('on'));
  el.classList.add('on');disc=pct;rSum();
}

function rSum(){
  const lm=lojaMul();
  const sub=OI.reduce((s,i)=>s+(i.pr*lm*i.qty*packMul(i,i.pk||'un')),0),dv=sub*(disc/100),tot=sub-dv;
  const s=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
  s('s-sub','R$ '+sub.toLocaleString('pt-BR',{minimumFractionDigits:2}));
  s('s-dsc','&#8722; R$ '+dv.toLocaleString('pt-BR',{minimumFractionDigits:2}));
  s('s-tot','R$ '+tot.toLocaleString('pt-BR',{minimumFractionDigits:2}));
}

const AI_REC_POOL={
  1:[{sku:'SAB-OMO-1KG',r:'Compra regularmente — estoque disponível'},{sku:'DES-SOL-500',r:'Não consta no pedido atual'},{sku:'ACU-UNI-5KG',r:'Alta demanda na região esta semana'},{sku:'ARR-TIO-5KG',r:'Giro mensal alto neste cliente'},{sku:'OLE-SOY-900',r:'Reposição em atraso — pedir junto'},{sku:'PAP-SAN-12',r:'Combo frequente com limpeza'},{sku:'CAF-PIL-500',r:'Sempre aceito no check-out'}],
  2:[{sku:'ARR-TIO-5KG',r:'Produto favorito — ideal para reativação'},{sku:'OLE-SOY-900',r:'Promoção disponível esta semana'},{sku:'PAP-SAN-12',r:'Excelente giro, preço competitivo'},{sku:'FEI-CHI-1KG',r:'Completa cesta básica do cliente'},{sku:'ACU-UNI-5KG',r:'Margem atrativa nesta curva'},{sku:'SAB-OMO-1KG',r:'Já comprou — pode repor'}],
  3:[{sku:'SHA-SUN-400',r:'Ainda não compra higiene pessoal'},{sku:'SAB-LUX-90',r:'Margem alta, fácil de comercializar'},{sku:'CRE-COL-90',r:'Produto novo no catálogo'},{sku:'DES-SOL-500',r:'Tendência de alta na categoria'},{sku:'ALV-AXE-150',r:'Top de linha no segmento'},{sku:'PAP-SAN-12',r:'Sempre sai rápido'}],
  4:[{sku:'ARR-TIO-5KG',r:'Maior volume histórico neste cliente'},{sku:'FEI-CHI-1KG',r:'Combo arroz e feijão sempre aceito'},{sku:'MAL-LAV-1KG',r:'Giro alto, reposição frequente'},{sku:'OLE-SOY-900',r:'Recorrente nos últimos 6 meses'},{sku:'ACU-UNI-5KG',r:'Categoria estável — boa margem'},{sku:'CAF-PIL-500',r:'Tíquete médio sobe com café'}],
  6:[{sku:'CAF-MEL-500',r:'Perfil gourmet — café especial ideal'},{sku:'CAF-PIL-500',r:'Bestseller da categoria'},{sku:'ACU-UNI-5KG',r:'Complementa linha de café'},{sku:'SHA-SUN-400',r:'Cross-sell para clientela premium'},{sku:'CRE-COL-90',r:'Encaixa no mix gourmet'}],
  9:[{sku:'SHA-SUN-400',r:'Não compra higiene premium ainda'},{sku:'ALV-AXE-150',r:'Alta demanda no segmento'},{sku:'DES-SOL-500',r:'Reposição semanal neste cliente'},{sku:'SAB-LUX-90',r:'Margem alta e giro constante'},{sku:'PAP-SAN-12',r:'Sempre presente nos pedidos'},{sku:'CRE-COL-90',r:'Novidade que cabe no mix'}],
};
const AI_REC_DEFAULT=[
  {sku:'ARR-TIO-5KG',r:'Alta rotatividade'},
  {sku:'FEI-CHI-1KG',r:'Combo popular'},
  {sku:'OLE-SOY-900',r:'Boa margem'},
  {sku:'SAB-OMO-1KG',r:'Top de limpeza'},
  {sku:'CAF-PIL-500',r:'Sempre aceito'},
  {sku:'ACU-UNI-5KG',r:'Essencial da cesta'},
  {sku:'PAP-SAN-12',r:'Margem saudável'},
  {sku:'DES-SOL-500',r:'Reposição rápida'},
];

function renderAIRecs(markNew){
  const el=document.getElementById('ai-recs');if(!el)return;
  const pool=AI_REC_POOL[selCid]||AI_REC_DEFAULT;
  const inCart=new Set(OI.map(i=>i.sku));
  const avail=pool.filter(r=>!inCart.has(r.sku));
  const recs=avail.slice(0,3);
  if(!recs.length){
    el.innerHTML=`<div style="padding:20px 14px;text-align:center;color:var(--muted);font-size:12px">Todas as sugestões deste cliente já estão no pedido.</div>`;
    return;
  }
  el.innerHTML=recs.map(r=>{
    const p=PRODS.find(x=>x.sku===r.sku)||{};
    const cls=markNew?'ai-item ai-new':'ai-item';
    return`<div class="${cls}"><div style="width:32px;height:32px;background:linear-gradient(135deg,var(--grn-l),var(--grn-xl));border-radius:var(--r);display:flex;align-items:center;justify-content:center;flex-shrink:0;border:1px solid rgba(30,107,52,.18)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="var(--grn-d)" stroke-width="1.6"/></svg></div><div class="ai-i-info"><div class="ai-i-nm">${p.nm||r.sku}${p.pr?` <span style="font-weight:500;color:var(--muted);font-size:11px">— R$ ${p.pr.toFixed(2)}</span>`:''}</div><div class="ai-i-rs">${r.r}</div></div><button class="btn-ar" onclick="addOI('${r.sku}')">Adicionar</button></div>`;
  }).join('');
}

function refreshAIRecs(){renderAIRecs(true);}

async function loadAIRecs(){
  const el=document.getElementById('ai-recs');if(!el)return;
  const c=CLIENTS.find(x=>x.id===selCid)||CLIENTS[0];
  el.innerHTML=`<div style="padding:16px;text-align:center;color:var(--muted);font-size:12px"><div class="spinner" style="margin:0 auto 8px"></div>Analisando histórico de ${c.nm.split(' ')[0]}...</div>`;
  await sl(700);
  renderAIRecs(false);
}

function openQuote(){
  if(!OI.length){toast('Adicione produtos ao pedido');return;}
  if(!selLoja){toast('Selecione a loja de faturamento');const ob=document.getElementById('ob-loja');if(ob)ob.focus();return;}
  const c=api.clients.get(selCid)||api.clients.list()[0];
  const l=lojaObj();const lm=l?l.m:1;
  const num=api.orders.nextId();
  const sub=OI.reduce((s,i)=>s+(i.pr*lm*i.qty*packMul(i,i.pk||'un')),0),dv=sub*(disc/100),tot=sub-dv;
  const pe=document.getElementById('pay-cond'),pf=document.getElementById('pay-form'),oe=document.getElementById('ob-obs');
  const pv=pe?pe.value:'av',pfv=pf?pf.value:'',obs=oe?oe.value:'';
  const payLbl=(PAYFORMLBL[pfv]?PAYFORMLBL[pfv]+' — ':'')+(PAYLBL[pv]||pv);
  const s=(id,v,h=false)=>{const e=document.getElementById(id);if(e){if(h)e.innerHTML=v;else e.textContent=v;}};
  s('q-num',num);s('q-cli',c.nm);s('q-pay',payLbl);s('q-del','A combinar');
  s('q-loja-txt',l?`${l.n} — ${l.nm}`:'—');
  s('q-date','Gerada em '+new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'}));
  s('q-tbody',OI.map(it=>{const pk=it.pk||'un';const mul=packMul(it,pk);const unitLbl=pk==='un'?'Unidade':`${PACK_LBL[pk]} (${mul}un)`;const prAdj=it.pr*lm;return`<tr><td><strong>${it.nm}</strong></td><td style="color:var(--muted);font-size:11px">${it.sku}</td><td>${it.qty}</td><td style="color:var(--muted)">${unitLbl}</td><td>R$ ${prAdj.toFixed(2)}</td><td style="font-weight:700;color:var(--grn)">R$ ${(prAdj*it.qty*mul*(1-disc/100)).toLocaleString('pt-BR',{minimumFractionDigits:2})}</td></tr>`;}).join(''),true);
  s('q-total','R$ '+tot.toLocaleString('pt-BR',{minimumFractionDigits:2}));
  const diffPct=Math.round((lm-1)*1000)/10;
  const lojaNote=diffPct===0?'Preço-base padrão':(diffPct>0?`+${diffPct.toFixed(1)}%`:`${diffPct.toFixed(1)}%`)+' em relação ao preço-base';
  s('q-savings',`Preços da loja ${l?l.n:''} — ${lojaNote}`);
  s('q-obs',obs?`Observações: ${obs}`:'Sem observações adicionais');
  openM('modal-quote');
}

function confirmOrder(){
  if(!selLoja){toast('Selecione a loja de faturamento');return;}
  const l=lojaObj();const lm=l?l.m:1;
  const c=api.clients.get(selCid)||api.clients.list()[0];
  const sub=OI.reduce((s,i)=>s+(i.pr*lm*i.qty*packMul(i,i.pk||'un')),0),tot=Math.round(sub*(1-disc/100));
  const pe=document.getElementById('pay-cond'),pf=document.getElementById('pay-form'),oe=document.getElementById('ob-obs');
  const pv=pe?pe.value:'av',pfv=pf?pf.value:'';
  const payLbl=(PAYFORMLBL[pfv]?PAYFORMLBL[pfv]+' — ':'')+(PAYLBL[pv]||pv);
  const lojaTxt=l?`${l.n} — ${l.nm}`:`Loja ${selLoja}`;
  const order=api.orders.create({
    cid:c.id,
    items:OI.map(i=>({sku:i.sku,qty:i.qty*packMul(i,i.pk||'un'),pk:i.pk||'un',packs:i.qty})),
    val:tot, pay:payLbl, disc, obs:oe?oe.value:'', loja:lojaTxt,
  });
  api.profile.addRevenue(tot);
  api.clients.registerOrder(c.id);
  OI.forEach(it=>api.products.decrementStock(it.sku, it.qty*packMul(it,it.pk||'un')));
  closeM('modal-quote');OI=[];disc=0;selLoja='';
  rOI();updateSB();
  const bdg=document.getElementById('bdg-ped');if(bdg)bdg.textContent=api.stats.ordersPending();
  toast(`Pedido ${order.id} confirmado — ${lojaTxt} — R$ ${tot.toLocaleString('pt-BR',{minimumFractionDigits:2})}`);
  setTimeout(()=>{go('pedidos');setTimeout(()=>ptab('lista',null),60);},900);
}

function waShare(){
  const c=CLIENTS.find(x=>x.id===selCid)||CLIENTS[0];
  const l=lojaObj();const lm=l?l.m:1;
  const tot=OI.reduce((s,i)=>s+(i.pr*lm*i.qty*packMul(i,i.pk||'un')),0)*(1-disc/100);
  const lojaTxt=l?`Loja ${l.n} — ${l.nm}`:'';
  const msg=`Prezado(a) ${c.nm.split(' ')[0]},\n\nSegue cotação Mart Minas${lojaTxt?' ('+lojaTxt+')':''}:\n${OI.map(i=>{const pk=i.pk||'un';const mul=packMul(i,pk);const lbl=pk==='un'?'un':`${PACK_LBL[pk]} (${mul}un)`;const prAdj=i.pr*lm;return`• ${i.nm} x${i.qty} ${lbl} = R$ ${(prAdj*i.qty*mul).toFixed(2)}`;}).join('\n')}\n\nTotal: R$ ${tot.toFixed(2)}\n\nMart Minas — Aqui você compra mais barato!`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank');
}

// ══════════════════════════════════
// ORDER LIST
// ══════════════════════════════════
