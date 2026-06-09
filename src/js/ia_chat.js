// ════ IA CHAT ════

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

function sendMsg(){
  const inp=document.getElementById('chat-inp');const msg=inp.value.trim();if(!msg)return;
  inp.value='';addUsr(msg);
  const lid='ld-'+Date.now();
  document.getElementById('chat-msgs').innerHTML+=`<div id="${lid}" class="msg-bot"><div class="bot-av">IA</div><div class="msg-bot-bbl"><div class="spinner"></div></div></div>`;
  document.getElementById('chat-msgs').scrollTop=99999;
  const q=msg.toLowerCase(),inat=CLIENTS.filter(c=>c.ld>=15),pct=Math.round((PROFILE.fat/PROFILE.meta)*100);
  let reply;
  if(q.includes('inativo')||q.includes('churn'))reply=`<strong>${inat.length} clientes inativos</strong> identificados: ${inat.sort((a,b)=>b.ld-a.ld).slice(0,3).map(c=>`<strong>${c.nm.split(' ')[0]}</strong> (${c.ld} dias)`).join(', ')}. Potencial: <strong>R$ ${(inat.reduce((s,c)=>s+c.tk,0)/1000).toFixed(0)}k</strong>.`;
  else if(q.includes('meta')||q.includes('faturament'))reply=`Meta em <strong>${pct}% ${pct>=100?'— Atingida':''}.</strong> R$ ${(PROFILE.fat/1000).toFixed(0)}k de R$ ${(PROFILE.meta/1000).toFixed(0)}k. Comissão estimada: <strong>R$ ${(PROFILE.fat*PROFILE.comm/100).toLocaleString('pt-BR',{minimumFractionDigits:2})}</strong>${pct>=100?' — bônus desbloqueado':''}.`;
  else if(q.includes('carteira')||q.includes('cliente'))reply=`Carteira com <strong>${CLIENTS.length} clientes</strong>. Curva A: ${CLIENTS.filter(c=>c.cv==='A').length} (80% fat.), B: ${CLIENTS.filter(c=>c.cv==='B').length}, C: ${CLIENTS.filter(c=>c.cv==='C').length}. <strong style="color:var(--red)">${inat.length} inativos</strong> representam R$ ${(inat.reduce((s,c)=>s+c.tk,0)/1000).toFixed(0)}k em risco.`;
  else if(q.includes('combo'))reply=`Combo recomendado: <strong>Arroz 5kg + Feijão 1kg + Óleo Soya 900ml</strong> com 5% de desconto. Taxa de aceitação de 84% esta semana. Ideal para reativação de clientes inativos.`;
  else if(q.includes('ligar')||q.includes('contatar'))reply=`Prioridade de contato: 1) <strong>Mercado Bom Preço</strong> (32 dias, Curva A), 2) <strong>Mercearia do Zé</strong> (25 dias, Curva C), 3) <strong>Padaria Pão e Arte</strong> (21 dias, Curva B). Inicie pelo Curva A para maior impacto.`;
  else reply=`Análise atual: meta <strong>${pct}%</strong>, ${inat.length} clientes inativos, ${ORDERS.filter(o=>o.st==='pen').length} pedidos pendentes. Posso detalhar inativos, metas, carteira, combos ou pedidos.`;
  chatHist.push({role:'user',content:msg},{role:'assistant',content:reply});
  const el=document.getElementById(lid);if(el)el.querySelector('.msg-bot-bbl').innerHTML=reply;
  document.getElementById('chat-msgs').scrollTop=99999;
}

function useQ(el){document.getElementById('chat-inp').value=el.textContent;sendMsg();}

// ══════════════════════════════════
// AGENDA
// ══════════════════════════════════
