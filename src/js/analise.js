// ════ ANÁLISE ════

async function rAnalise(){
  const pct=Math.round((PROFILE.fat/PROFILE.meta)*100);
  document.getElementById('an-totals').innerHTML=[
    {l:'Faturamento',v:`R$ ${(PROFILE.fat/1000).toFixed(0)}k`,tr:'+ 12,4%',up:true},
    {l:'Ticket Médio',v:'R$ 2.480',tr:'+ 4,1%',up:true},
    {l:'Pedidos',v:ORDERS.length,tr:'+ 8%',up:true},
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
        ${[
          {l:'Básico',       v:'R$ 152k', p:18, c:'var(--grn)'},
          {l:'Carnes',       v:'R$ 118k', p:14, c:'var(--red)'},
          {l:'Bebida Fria',  v:'R$ 102k', p:12, c:'var(--blu)'},
          {l:'Mercearia',    v:'R$ 102k', p:12, c:'var(--grn-d)'},
          {l:'Lacteos',      v:'R$ 93k',  p:11, c:'#0e7490'},
          {l:'Limpeza',      v:'R$ 85k',  p:10, c:'var(--amb)'},
          {l:'Matinais',     v:'R$ 68k',  p:8,  c:'#b45309'},
          {l:'Bebida Quente',v:'R$ 51k',  p:6,  c:'#5b21b6'},
          {l:'Bomboniere',   v:'R$ 42k',  p:5,  c:'#9f1239'},
          {l:'Bazar',        v:'R$ 34k',  p:4,  c:'var(--muted)'},
        ].map(d=>`<div class="mg-row"><div class="mg-lbl"><span>${d.l}</span><div><span style="color:var(--muted);margin-right:10px">${d.v}</span><strong style="color:${d.c}">${d.p}%</strong></div></div><div class="mg-track"><div class="mg-fill" style="width:${d.p*2}%;background:${d.c}"></div></div></div>`).join('')}
      </div>
    </div>
    <div class="card an-full">
      <div class="card-hdr"><span class="card-title"><span class="card-ic ci-g"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-7h6v7" stroke="var(--grn)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Clientes por perfil</span><span style="font-size:11px;color:var(--muted);font-weight:500">${CLIENTS.length} clientes na carteira</span></div>
      <div style="padding:14px 16px">
        ${(()=>{
          const segCount={};
          CLIENTS.forEach(c=>{const s=c.seg||'Outros';segCount[s]=(segCount[s]||0)+1;});
          const palette=['var(--grn)','var(--blu)','var(--amb)','var(--red)','var(--grn-d)','#5b21b6','#0e7490','#b45309','#9f1239','var(--muted)'];
          const rows=Object.entries(segCount).sort((a,b)=>b[1]-a[1]);
          const tot=CLIENTS.length||1;
          return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">${rows.map(([seg,n],i)=>{
            const c=palette[i%palette.length];
            const p=Math.round((n/tot)*100);
            return `<div class="mg-row" style="margin:0"><div class="mg-lbl"><span>${seg}</span><div><span style="color:var(--muted);margin-right:10px">${n} cliente${n>1?'s':''}</span><strong style="color:${c}">${p}%</strong></div></div><div class="mg-track"><div class="mg-fill" style="width:${p*2}%;max-width:100%;background:${c}"></div></div></div>`;
          }).join('')}</div>`;
        })()}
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
  document.getElementById('an-ai-txt').innerHTML=`<strong>Resumo executivo:</strong> Abril apresenta <span class="ai-hl">crescimento de 12,4%</span> no faturamento (R$ ${(PROFILE.fat/1000).toFixed(0)}k), com meta em <span class="ai-hl">${pct}%</span>. Os ${CLIENTS.filter(c=>c.cv==='A').length} clientes Curva A respondem por 80% da receita.<br><br><strong>Alertas críticos:</strong> <span class="ai-warn">${inat.length} clientes inativos</span>, sendo ${inat.filter(c=>c.ld>=30).length} com mais de 30 dias sem pedido. Potencial de recuperação: <span class="ai-hl">R$ ${(inat.reduce((s,c)=>s+c.tk,0)/1000).toFixed(0)}k</span>.<br><br><strong>Recomendação:</strong> Priorizar contato com ${inat.filter(c=>c.cv!=='C').length} clientes inativos Curva A e B esta semana. Combo arroz, feijão e óleo tem 84% de aceitação — estratégia ideal para reativação.<div class="ai-tags"><span class="ai-tag at-g">Meta: ${pct}%</span><span class="ai-tag at-r">${inat.filter(c=>c.ld>=30).length} inativos urgentes</span><span class="ai-tag at-b">Combo para reativação</span></div>`;
}

async function runAnalysis(){toast('Atualizando análise com IA...');await sl(200);rAnalise();}

// ══════════════════════════════════
// IA CHAT
// ══════════════════════════════════
