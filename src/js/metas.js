// ════ METAS ════

// Linhas da campanha Top Linhas: cada linha mapeia para categorias/famílias de PRODS
const TOPLINHAS = [
  {k:'Bomboniere', m:p => p.cat==='Padaria' || p.sku.startsWith('ACH-') || p.sku.startsWith('BOL-') || p.sku.startsWith('BIS-')},
  {k:'Mercearia',  m:p => p.cat==='Alimentos'},
  {k:'Limpeza',    m:p => p.cat==='Limpeza'},
  {k:'Perfumaria', m:p => p.cat==='Higiene'},
  {k:'Bazar',      m:p => p.cat==='Bazar'},
];

// Metas de campanhas — editáveis pelo supervisor/gerencial
let CAMP_METAS = {topLinhas: 20000, balyFat: 5000};

// Filtros da aba "Metas da Equipe"
let eqF = {loja:'', mes:''};

function rMetas(){
  const pct=Math.round((PROFILE.fat/PROFILE.meta)*100),comm=PROFILE.fat*PROFILE.comm/100,bonus=pct>=100?PROFILE.fat*0.001:0;
  const hdr=document.getElementById('meta-header-actions');
  if(hdr){
    hdr.innerHTML=can('create_campaign')
      ? `<button class="btn btn-p btn-sm" onclick="newCampaign()">Nova Campanha</button>`
      : '';
  }
  document.getElementById('meta-kpis').innerHTML=`
    <div class="kpi ac-g" style="cursor:default"><div class="kpi-top"><div class="kpi-ico ki-g"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="var(--grn)" stroke-width="1.6"/><circle cx="12" cy="12" r="5" stroke="var(--grn)" stroke-width="1.6"/><circle cx="12" cy="12" r="1.5" fill="var(--grn)"/></svg></div><span class="kpi-badge ${pct>=100?'kb-up':'kb-dn'}">${pct}%</span></div><div class="kpi-val">R$ ${(PROFILE.fat/1000).toFixed(0)}k</div><div class="kpi-lbl">Faturado vs Meta R$ ${(PROFILE.meta/1000).toFixed(0)}k</div></div>
    <div class="kpi ac-a" style="cursor:default"><div class="kpi-top"><div class="kpi-ico ki-a"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6" stroke="var(--amb)" stroke-width="1.8" stroke-linecap="round"/></svg></div></div><div class="kpi-val">R$ ${((comm+bonus)/1000).toFixed(1)}k</div><div class="kpi-lbl">Comissão Estimada${pct>=100?' + Bônus':''}</div></div>
    <div class="kpi ac-b" style="cursor:default"><div class="kpi-top"><div class="kpi-ico ki-b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="var(--blu)" stroke-width="1.6"/><rect x="9" y="3" width="6" height="4" rx="1" stroke="var(--blu)" stroke-width="1.6"/></svg></div></div><div class="kpi-val">${ORDERS.filter(o=>o.st!=='can').length}</div><div class="kpi-lbl">Pedidos Válidos no Mês</div></div>`;
  document.getElementById('meta-panels').innerHTML=`
    <div class="card">
      <div class="card-hdr" style="display:flex;justify-content:space-between;align-items:center"><span class="card-title"><span class="card-ic ci-g"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 14l3-4 3 2 3-5 3 3" stroke="var(--grn)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Progresso da Meta</span>${can('set_meta')?`<button class="btn btn-gl btn-xs" onclick="editMetaMensal()">Editar Meta</button>`:''}</div>
      <div style="padding:16px 18px">
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>Meta mensal</span><strong>R$ ${(PROFILE.meta/1000).toFixed(0)}k</strong></div>
        <div class="prog-track"><div class="prog-fill" style="width:${Math.min(100,pct)}%;background:linear-gradient(90deg,var(--grn),var(--grn-d))"></div></div>
        <div style="font-size:12px;color:var(--grn);margin-top:5px;font-weight:700">${pct}% ${pct>=100?'— Meta superada':'— Faltam R$ '+((PROFILE.meta-PROFILE.fat)/1000).toFixed(1)+'k'}</div>
        <div style="margin-top:16px;display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${ORDERS.filter(o=>o.st!=='can').slice(0,6).map(o=>`<div style="background:var(--bg);border:1px solid var(--brd);border-radius:var(--rl);padding:8px 10px"><div style="font-size:10px;color:var(--muted)">${o.id}</div><div style="font-size:13px;font-weight:700">R$ ${o.val.toLocaleString('pt-BR',{minimumFractionDigits:2})}</div><div style="font-size:10px;color:var(--slate)">${o.cl.split(' ')[0]}</div></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-hdr"><span class="card-title"><span class="card-ic ci-a"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6" stroke="var(--amb)" stroke-width="1.8" stroke-linecap="round"/></svg></span>Detalhamento da Comissão</span></div>
      <div style="padding:16px 18px">
        <div class="sum-row"><span>Faturamento total</span><span>R$ ${PROFILE.fat.toLocaleString('pt-BR',{minimumFractionDigits:2})}</span></div>
        <div class="sum-row"><span>Taxa de comissão</span><span>${PROFILE.comm}%</span></div>
        <div class="sum-row"><span>Comissão base</span><span style="font-weight:700">R$ ${comm.toLocaleString('pt-BR',{minimumFractionDigits:2})}</span></div>
        ${pct>=100?`<div class="sum-row"><span>Bônus por meta atingida (+0,1%)</span><span style="color:var(--grn);font-weight:700">+ R$ ${bonus.toLocaleString('pt-BR',{minimumFractionDigits:2})}</span></div>`:'<div class="sum-row"><span>Bônus de meta (acima de 100%)</span><span style="color:var(--muted)">Não desbloqueado</span></div>'}
        <div class="sum-total"><span>Total Estimado</span><span>R$ ${(comm+bonus).toLocaleString('pt-BR',{minimumFractionDigits:2})}</span></div>
        <div style="background:var(--grn-xl);border:1px solid rgba(30,107,52,.15);border-radius:var(--rl);padding:11px 13px;margin-top:14px;font-size:12.5px;color:var(--grn-d)">Com crescimento de 12,4% ao mês você está no caminho para superar a meta de R$ ${Math.round((PROFILE.meta*1.1)/1000).toFixed(0)}k no próximo mês.</div>
      </div>
    </div>
    ${rCampTopLinhas()}
    ${rCampBaly()}`;
}

function rCampTopLinhas(){
  const valid=ORDERS.filter(o=>o.st!=='can');
  const META_LINHA=CAMP_METAS.topLinhas;
  const linhas=TOPLINHAS.map(L=>{
    let fat=0;
    valid.forEach(o=>{
      const fatorDesc=1-(o.disc||0)/100;
      o.items.forEach(it=>{
        const p=PRODS.find(x=>x.sku===it.sku);
        if(p&&L.m(p))fat+=p.pr*it.qty*fatorDesc;
      });
    });
    const pct=Math.min(100,Math.round(fat/META_LINHA*100));
    return {k:L.k, fat, pct, hit:fat>=META_LINHA};
  });
  const done=linhas.filter(l=>l.hit).length;
  const totalFat=linhas.reduce((s,l)=>s+l.fat,0);
  const totalMeta=META_LINHA*5;
  const pctGeral=Math.min(100,Math.round(totalFat/totalMeta*100));
  const fmt=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  return `
    <div class="card" style="grid-column:1 / -1">
      <div class="card-hdr" style="display:flex;justify-content:space-between;align-items:center">
        <span class="card-title"><span class="card-ic ci-g"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 4h4v16H4zM10 8h4v12h-4zM16 2h4v18h-4z" stroke="var(--grn)" stroke-width="1.8" stroke-linecap="round"/></svg></span>Campanha Top Linhas</span>
        <div style="display:flex;align-items:center;gap:8px">
          ${can('edit_campaign')?`<button class="btn btn-gl btn-xs" onclick="editCampTopLinhas()">Editar Meta</button>`:''}
          <span style="font-size:11.5px;font-weight:700;color:${done>=5?'var(--grn)':'var(--amb)'};background:${done>=5?'var(--grn-l)':'#fef3c7'};padding:3px 9px;border-radius:100px">${done}/5 linhas</span>
        </div>
      </div>
      <div style="padding:16px 18px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span style="font-size:12.5px;color:var(--slate)">Fature <strong>R$ ${META_LINHA.toLocaleString('pt-BR')}</strong> em cada uma das 5 linhas no mês.</span>
          <span style="font-size:12px;font-weight:700;color:var(--grn-d)">${fmt(totalFat)} <span style="color:var(--muted);font-weight:500">/ ${fmt(totalMeta)}</span></span>
        </div>
        <div class="prog-track"><div class="prog-fill" style="width:${pctGeral}%;background:linear-gradient(90deg,var(--grn-m),var(--grn))"></div></div>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:14px">
          ${linhas.map(l=>`
            <div style="background:${l.hit?'var(--grn-xl)':'var(--bg)'};border:1.5px solid ${l.hit?'var(--grn-m)':'var(--brd)'};border-radius:var(--rl);padding:12px 10px;text-align:center;transition:all .15s">
              <div style="width:30px;height:30px;margin:0 auto 7px;background:${l.hit?'var(--grn)':'var(--white)'};border:1px solid ${l.hit?'var(--grn)':'var(--brd)'};border-radius:50%;display:flex;align-items:center;justify-content:center">
                ${l.hit
                  ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
                  : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="var(--muted)" stroke-width="1.6"/></svg>'}
              </div>
              <div style="font-size:12.5px;font-weight:700;color:${l.hit?'var(--grn-d)':'var(--slate)'}">${l.k}</div>
              <div style="font-size:11.5px;font-weight:700;color:${l.hit?'var(--grn-d)':'var(--ink)'};margin-top:4px">${fmt(l.fat)}</div>
              <div style="height:4px;background:${l.hit?'rgba(30,107,52,.18)':'var(--brd)'};border-radius:2px;margin:6px 2px 4px;overflow:hidden"><div style="height:100%;width:${l.pct}%;background:${l.hit?'var(--grn)':'var(--grn-m)'};transition:width .5s"></div></div>
              <div style="font-size:10px;color:var(--muted)">${l.pct}% de R$ ${META_LINHA.toLocaleString('pt-BR')}</div>
            </div>`).join('')}
        </div>
        ${done>=5
          ? `<div style="background:var(--grn-xl);border:1px solid rgba(30,107,52,.2);border-radius:var(--rl);padding:10px 13px;margin-top:12px;font-size:12.5px;color:var(--grn-d);font-weight:600">Campanha concluída — todas as 5 linhas superaram R$ ${META_LINHA.toLocaleString('pt-BR')}.</div>`
          : `<div style="background:#fef3c7;border:1px solid #fde68a;border-radius:var(--rl);padding:10px 13px;margin-top:12px;font-size:12.5px;color:#92400e">Faltam ${5-done} ${5-done===1?'linha':'linhas'} para bater a meta de R$ ${META_LINHA.toLocaleString('pt-BR')}.</div>`}
      </div>
    </div>`;
}

function rCampBaly(){
  const valid=ORDERS.filter(o=>o.st!=='can');
  const balySkus=new Set(PRODS.filter(p=>p.forn==='Baly').map(p=>p.sku));
  let fat=0,unid=0;
  const cliSet=new Set();
  const skuCount={};
  valid.forEach(o=>{
    let hasBaly=false;
    o.items.forEach(it=>{
      if(balySkus.has(it.sku)){
        const p=PRODS.find(x=>x.sku===it.sku);
        if(p){
          const fatorDesc=1-(o.disc||0)/100;
          fat+=p.pr*it.qty*fatorDesc;
          unid+=it.qty;
          skuCount[it.sku]=(skuCount[it.sku]||0)+it.qty;
        }
        hasBaly=true;
      }
    });
    if(hasBaly)cliSet.add(o.cid);
  });
  const nCli=cliSet.size;
  const me={nm:PROFILE.nm,cod:PROFILE.codigo,fat,cli:nCli,self:true};
  const rankFat=[...BALY_RANKING,me].sort((a,b)=>b.fat-a.fat);
  const rankCli=[...BALY_RANKING,me].sort((a,b)=>b.cli-a.cli||b.fat-a.fat);
  const posFat=rankFat.findIndex(v=>v.self)+1;
  const posCli=rankCli.findIndex(v=>v.self)+1;
  const total=rankFat.length;
  const skus=Object.entries(skuCount).sort((a,b)=>b[1]-a[1]);
  const fmt=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const posBadge=(pos,tot)=>{
    const color=pos===1?'#d97706':pos<=3?'#92400e':'#78350f';
    const bg=pos===1?'linear-gradient(135deg,#fbbf24,#d97706)':pos<=3?'linear-gradient(135deg,#fde68a,#f59e0b)':'linear-gradient(135deg,#fef3c7,#fde68a)';
    const textColor=pos===1?'#fff':color;
    return `<div style="display:inline-flex;align-items:center;gap:6px"><div style="width:34px;height:34px;background:${bg};color:${textColor};border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;font-family:var(--font-h);box-shadow:0 3px 8px rgba(217,119,6,.3)">${pos}º</div><span style="font-size:11px;color:#92400e;font-weight:600">de ${tot}</span></div>`;
  };
  const rankRow=(list,key,myKey)=>list.slice(0,6).map((v,i)=>{
    const pos=i+1;
    const isSelf=v.self;
    const val=key==='fat'?fmt(v.fat):`${v.cli} clientes`;
    return `<div style="display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:var(--r);background:${isSelf?'linear-gradient(90deg,rgba(245,158,11,.18),transparent 85%)':'transparent'};border:${isSelf?'1px solid #fbbf24':'1px solid transparent'}">
      <div style="width:22px;height:22px;background:${pos===1?'#d97706':pos<=3?'#f59e0b':'var(--bg)'};color:${pos<=3?'#fff':'var(--slate)'};border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11px;flex-shrink:0">${pos}</div>
      <div style="flex:1;min-width:0">
        <div style="font-size:12px;font-weight:${isSelf?'800':'600'};color:${isSelf?'#78350f':'var(--ink)'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${v.nm}${isSelf?' <span style=\"font-size:9.5px;background:#d97706;color:#fff;padding:1px 5px;border-radius:3px;margin-left:4px;font-weight:700\">VOCÊ</span>':''}</div>
        <div style="font-size:10px;color:var(--muted)">${v.cod}</div>
      </div>
      <div style="font-size:12px;font-weight:700;color:${isSelf?'#78350f':'var(--slate)'}">${val}</div>
    </div>`;
  }).join('');
  return `
    <div class="card" style="grid-column:1 / -1;border:1.5px solid #f59e0b;box-shadow:0 6px 20px -8px rgba(245,158,11,.25)">
      <div class="card-hdr" style="display:flex;justify-content:space-between;align-items:center;background:linear-gradient(90deg,#fef3c7,transparent 80%)">
        <span class="card-title"><span class="card-ic" style="background:#fef3c7"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Campanha Energético Baly</span>
        <span style="font-size:10px;font-weight:800;letter-spacing:.1em;color:#92400e;background:#fef3c7;padding:3px 9px;border-radius:5px;font-family:var(--font-h)">RANKING — O MAIOR FATURAMENTO GANHA</span>
      </div>
      <div style="padding:16px 18px">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px">
          <div style="background:linear-gradient(135deg,#fef3c7,#fff);border:1px solid #fde68a;border-radius:var(--rl);padding:14px 16px">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px">
              <div style="font-size:11px;color:#92400e;font-weight:600;letter-spacing:.04em;text-transform:uppercase">Faturamento Baly</div>
              ${posBadge(posFat,total)}
            </div>
            <div style="font-size:24px;font-weight:800;color:#78350f;font-family:var(--font-h);margin-top:4px">${fmt(fat)}</div>
            <div style="font-size:11.5px;color:#92400e;margin-top:3px">${unid} unidades vendidas no mês</div>
          </div>
          <div style="background:linear-gradient(135deg,#fef3c7,#fff);border:1px solid #fde68a;border-radius:var(--rl);padding:14px 16px">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px">
              <div style="font-size:11px;color:#92400e;font-weight:600;letter-spacing:.04em;text-transform:uppercase">Clientes que compraram Baly</div>
              ${posBadge(posCli,total)}
            </div>
            <div style="font-size:24px;font-weight:800;color:#78350f;font-family:var(--font-h);margin-top:4px">${nCli}</div>
            <div style="font-size:11.5px;color:#92400e;margin-top:3px">com pelo menos 1 item Baly</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px">
          <div>
            <div style="font-size:11.5px;color:var(--slate);font-weight:700;margin-bottom:6px;letter-spacing:.02em">RANKING POR FATURAMENTO</div>
            <div style="background:var(--white);border:1px solid var(--brd);border-radius:var(--rl);padding:4px">${rankRow(rankFat,'fat')}</div>
          </div>
          <div>
            <div style="font-size:11.5px;color:var(--slate);font-weight:700;margin-bottom:6px;letter-spacing:.02em">RANKING POR CLIENTES</div>
            <div style="background:var(--white);border:1px solid var(--brd);border-radius:var(--rl);padding:4px">${rankRow(rankCli,'cli')}</div>
          </div>
        </div>
        ${skus.length?`<div style="font-size:11.5px;color:var(--slate);font-weight:600;margin-bottom:6px">Seus SKUs Baly mais vendidos</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${skus.map(([sku,qty])=>{const p=PRODS.find(x=>x.sku===sku);return`<div style="background:var(--bg);border:1px solid var(--brd);border-radius:100px;padding:5px 11px;font-size:11.5px"><strong>${p?p.nm:sku}</strong> <span style="color:var(--muted)">— ${qty}un</span></div>`;}).join('')}</div>`:'<div style="color:var(--muted);font-size:12px;text-align:center;padding:12px">Nenhum pedido com produtos Baly até o momento.</div>'}
      </div>
    </div>`;
}

// ══════════════════════════════════
// EDITORES DE META/CAMPANHA (supervisor/gerencial)
// ══════════════════════════════════

function editMetaMensal(){
  if(!can('set_meta'))return denyRole();
  const atual=PROFILE.meta;
  const v=prompt('Nova meta mensal (R$):',atual);
  if(v==null)return;
  const n=parseFloat(String(v).replace(/\./g,'').replace(',','.'));
  if(isNaN(n)||n<=0){toast('Valor inválido');return;}
  api.profile.update({meta:Math.round(n)});
  rMetas();updateSB();rDash();
  toast(`Meta mensal atualizada para R$ ${PROFILE.meta.toLocaleString('pt-BR')}`);
}

function editCampTopLinhas(){
  if(!can('edit_campaign'))return denyRole();
  const v=prompt('Meta por linha na campanha Top Linhas (R$):',CAMP_METAS.topLinhas);
  if(v==null)return;
  const n=parseFloat(String(v).replace(/\./g,'').replace(',','.'));
  if(isNaN(n)||n<=0){toast('Valor inválido');return;}
  CAMP_METAS.topLinhas=Math.round(n);
  rMetas();toast(`Meta Top Linhas: R$ ${CAMP_METAS.topLinhas.toLocaleString('pt-BR')} por linha`);
}
// Obs: CAMP_METAS (Top Linhas/Baly legados) permanece como estado local;
// campanhas criadas pelo gerencial já passam pela facade (api.campaigns.*).

function newCampaign(){
  if(!can('create_campaign'))return denyRole();
  go('campanhas');
}

// ══════════════════════════════════
// METAS DA EQUIPE (supervisor/gerencial) — página própria
// ══════════════════════════════════

// Gera 12 opções de mês a partir do mês corrente
function mesesOpts(){
  const now=new Date();
  const arr=[];
  const NAMES=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  for(let i=0;i<12;i++){
    const d=new Date(now.getFullYear(),now.getMonth()+i,1);
    const ym=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
    arr.push({v:ym,lbl:NAMES[d.getMonth()]+'/'+d.getFullYear()});
  }
  return arr;
}

function rMetasEquipe(){
  if(!can('set_meta'))return;
  const host=document.getElementById('metas-equipe-body');if(!host)return;
  const meses=mesesOpts();
  if(!eqF.mes)eqF.mes=meses[0].v;
  const lojasUsadas=LOJAS.filter(l=>TEAM.some(t=>t.loja===l.n));
  const team=TEAM.filter(v=>!eqF.loja||v.loja===eqF.loja);
  const mesLbl=meses.find(m=>m.v===eqF.mes)?.lbl||'';
  const fmtInp=v=>v==null||isNaN(v)?'':String(v);
  const lojaNome=n=>{const l=LOJAS.find(x=>x.n===n);return l?`${l.n} — ${l.nm}`:n;};

  const supId=PROFILE.supId||'SP-001';
  const supInfo=SUPERVISORS.find(s=>s.cod===supId);
  const supMensal=(SUP_METAS[supId]||{})[eqF.mes]||0;

  const linhasMeta=team.map(v=>{
    const val=(TEAM_METAS[v.cod]||{})[eqF.mes];
    return `<tr>
      <td><strong>${v.nm}</strong></td>
      <td style="color:var(--muted);font-size:11px">${v.cod}</td>
      <td style="color:var(--slate)">${lojaNome(v.loja)}</td>
      <td><input class="fi" type="number" min="0" step="1000" value="${fmtInp(val)}" placeholder="0" data-mkind="mensal" data-cod="${v.cod}" oninput="updateMetaSums()" style="max-width:180px;text-align:right"></td>
    </tr>`;
  }).join('');

  const campsHtml=CAMPANHAS.map(c=>{
    const supCamp=(SUP_CAMP_METAS[c.k]||{})[supId]||0;
    const rows=team.map(v=>{
      const val=(CAMP_METAS_TEAM[c.k]||{})[v.cod];
      return `<tr>
        <td><strong>${v.nm}</strong></td>
        <td style="color:var(--muted);font-size:11px">${v.cod}</td>
        <td style="color:var(--slate)">${lojaNome(v.loja)}</td>
        <td><input class="fi" type="number" min="0" step="500" value="${fmtInp(val)}" placeholder="${c.def}" data-mkind="camp" data-camp="${c.k}" data-cod="${v.cod}" oninput="updateMetaSums()" style="max-width:180px;text-align:right"></td>
      </tr>`;
    }).join('');
    return `
    <div class="card" style="margin-top:14px">
      <div class="card-hdr" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <span class="card-title"><span class="card-ic ci-a"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="var(--amb)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Campanha: ${c.nm}</span>
        <span style="font-size:11.5px;color:var(--muted)">${c.sub}</span>
      </div>
      <div style="padding:12px 16px;display:flex;gap:14px;align-items:flex-end;flex-wrap:wrap;border-bottom:1px solid var(--brd)">
        <div style="flex:0 0 220px"><div class="flbl">Meta do supervisor (definida pelo gerente)</div>
          <div class="fi" data-supkind="camp" data-camp="${c.k}" data-val="${supCamp}" style="background:var(--bg);color:${supCamp>0?'var(--ink)':'var(--muted)'};text-align:right;font-weight:700">${supCamp>0?'R$ '+supCamp.toLocaleString('pt-BR',{minimumFractionDigits:2}):'— não definida —'}</div>
        </div>
        <div style="flex:1;min-width:220px" id="sum-camp-${c.k}"></div>
      </div>
      <table class="tbl">
        <thead><tr><th>Vendedor</th><th>Código</th><th>Loja</th><th style="text-align:right">Meta (R$)</th></tr></thead>
        <tbody>${rows||`<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:16px">Nenhum vendedor no filtro selecionado</td></tr>`}</tbody>
      </table>
    </div>`;
  }).join('');

  host.innerHTML=`
    <div class="card" style="margin-bottom:14px">
      <div class="card-hdr">
        <span class="card-title"><span class="card-ic ci-g"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="4" stroke="var(--grn)" stroke-width="1.7"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke="var(--grn)" stroke-width="1.7" stroke-linecap="round"/><path d="M16 3.13a4 4 0 010 7.75" stroke="var(--grn)" stroke-width="1.7" stroke-linecap="round"/></svg></span>Filtros</span>
      </div>
      <div style="padding:14px 16px;display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end">
        <div style="flex:1;min-width:200px"><div class="flbl">Loja</div>
          <select class="fi" onchange="eqF.loja=this.value;rMetasEquipe()">
            <option value="">Todas as lojas (${TEAM.length} vendedores)</option>
            ${lojasUsadas.map(l=>{const n=TEAM.filter(t=>t.loja===l.n).length;return`<option value="${l.n}" ${eqF.loja===l.n?'selected':''}>${l.n} — ${l.nm} (${n})</option>`;}).join('')}
          </select>
        </div>
        <div style="flex:1;min-width:200px"><div class="flbl">Mês de referência</div>
          <select class="fi" onchange="eqF.mes=this.value;rMetasEquipe()">
            ${meses.map(m=>`<option value="${m.v}" ${eqF.mes===m.v?'selected':''}>${m.lbl}</option>`).join('')}
          </select>
        </div>
        <div style="flex:0 0 auto;padding:0 4px;font-size:12px;color:var(--slate)">
          <strong>${team.length}</strong> vendedor${team.length!==1?'es':''} no filtro • mês <strong>${mesLbl}</strong>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-hdr" style="display:flex;justify-content:space-between;align-items:center"><span class="card-title"><span class="card-ic ci-b"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 14l3-4 3 2 3-5 3 3" stroke="var(--blu)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Meta Mensal — ${mesLbl}</span></div>
      <div style="padding:12px 16px;display:flex;gap:14px;align-items:flex-end;flex-wrap:wrap;border-bottom:1px solid var(--brd)">
        <div style="flex:0 0 260px"><div class="flbl">Meta do supervisor${supInfo?' — '+supInfo.nm:''} (definida pelo gerente)</div>
          <div class="fi" data-supkind="mensal" data-val="${supMensal}" style="background:var(--bg);color:${supMensal>0?'var(--ink)':'var(--muted)'};text-align:right;font-weight:700">${supMensal>0?'R$ '+supMensal.toLocaleString('pt-BR',{minimumFractionDigits:2}):'— não definida para este mês —'}</div>
        </div>
        <div style="flex:1;min-width:220px" id="sum-mensal"></div>
      </div>
      <table class="tbl">
        <thead><tr><th>Vendedor</th><th>Código</th><th>Loja</th><th style="text-align:right">Meta (R$)</th></tr></thead>
        <tbody>${linhasMeta||`<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:16px">Nenhum vendedor no filtro selecionado</td></tr>`}</tbody>
      </table>
    </div>

    ${campsHtml}

    <div style="margin-top:14px;display:flex;justify-content:flex-end">
      <button class="btn btn-p btn-sm" onclick="saveMetasEquipe()">Salvar Alterações</button>
    </div>`;

  updateMetaSums();
}

// Lê o valor atual considerando inputs visíveis + estado salvo dos não visíveis
function readSumMensal(){
  const host=document.getElementById('metas-equipe-body');
  const visible={};
  host.querySelectorAll('input[data-mkind="mensal"]').forEach(inp=>{
    const v=parseFloat(inp.value);visible[inp.dataset.cod]=isNaN(v)?0:v;
  });
  let sum=0;
  TEAM.forEach(v=>{
    if(v.cod in visible)sum+=visible[v.cod];
    else sum+=((TEAM_METAS[v.cod]||{})[eqF.mes])||0;
  });
  return sum;
}
function readSumCamp(ck){
  const host=document.getElementById('metas-equipe-body');
  const visible={};
  host.querySelectorAll(`input[data-mkind="camp"][data-camp="${ck}"]`).forEach(inp=>{
    const v=parseFloat(inp.value);visible[inp.dataset.cod]=isNaN(v)?0:v;
  });
  let sum=0;
  TEAM.forEach(v=>{
    if(v.cod in visible)sum+=visible[v.cod];
    else sum+=((CAMP_METAS_TEAM[ck]||{})[v.cod])||0;
  });
  return sum;
}
function readSupInput(selector){
  const el=document.querySelector(selector);
  if(!el)return 0;
  // Suporta tanto <input> (gerencial, editável) quanto <div data-val> (supervisor, read-only)
  const raw=el.tagName==='INPUT'?el.value:el.dataset.val;
  const v=parseFloat(raw);return isNaN(v)?0:v;
}

// Renderiza o indicador de soma vs meta do supervisor
function sumBadgeHTML(sum,target){
  const fmt=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const diff=sum-target;
  const ok=target>0&&sum>=target;
  const lbl=ok?'Soma atinge a meta':(target<=0?'Defina a meta do supervisor':`Faltam ${fmt(Math.abs(diff))} para atingir a meta`);
  const color=ok?'var(--grn-d)':'var(--red)';
  const bg=ok?'var(--grn-xl)':'#fee2e2';
  const bd=ok?'rgba(30,107,52,.25)':'rgba(200,16,46,.2)';
  return `<div style="background:${bg};border:1px solid ${bd};border-radius:var(--rl);padding:10px 14px;font-size:12px;color:${color}">
    <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
      <span>Soma da equipe: <strong>${fmt(sum)}</strong></span>
      <span>Meta supervisor: <strong>${fmt(target)}</strong></span>
    </div>
    <div style="font-weight:700;margin-top:3px">${lbl}</div>
  </div>`;
}

function updateMetaSums(){
  const host=document.getElementById('metas-equipe-body');if(!host)return;
  // Mensal
  const supMensal=readSupInput('input[data-supkind="mensal"]');
  const sumM=readSumMensal();
  const elM=document.getElementById('sum-mensal');if(elM)elM.innerHTML=sumBadgeHTML(sumM,supMensal);
  // Campanhas
  CAMPANHAS.forEach(c=>{
    const supC=readSupInput(`input[data-supkind="camp"][data-camp="${c.k}"]`);
    const sumC=readSumCamp(c.k);
    const el=document.getElementById('sum-camp-'+c.k);if(el)el.innerHTML=sumBadgeHTML(sumC,supC);
  });
}

function saveMetasEquipe(){
  if(!can('set_meta'))return denyRole();
  const host=document.getElementById('metas-equipe-body');if(!host)return;
  const fmt=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});

  // ── Validação: soma das metas da equipe deve atingir a meta do supervisor ──
  // A meta do supervisor é definida pelo gerente (read-only aqui).
  const supMensal=readSupInput('[data-supkind="mensal"]');
  if(supMensal<=0){toast('Meta do supervisor ainda não foi definida pelo gerente para este mês');return;}
  const sumM=readSumMensal();
  if(sumM<supMensal){toast(`Meta mensal bloqueada — soma da equipe (${fmt(sumM)}) é menor que a meta do supervisor (${fmt(supMensal)})`);return;}

  for(const c of CAMPANHAS){
    const supC=readSupInput(`[data-supkind="camp"][data-camp="${c.k}"]`);
    if(supC<=0){toast(`Campanha ${c.nm}: meta do supervisor ainda não foi definida pelo gerente`);return;}
    const sumC=readSumCamp(c.k);
    if(sumC<supC){toast(`Campanha ${c.nm} bloqueada — soma da equipe (${fmt(sumC)}) é menor que a meta do supervisor (${fmt(supC)})`);return;}
  }

  // ── Persistência (apenas metas de vendedores; meta do supervisor é gravada pelo gerencial) ──
  let nMensal=0,nCamp=0;
  const now=new Date();
  const curMes=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  host.querySelectorAll('input[data-mkind]').forEach(inp=>{
    const cod=inp.dataset.cod;
    const raw=inp.value.trim();
    const val=raw===''?null:parseFloat(raw);
    if(inp.dataset.mkind==='mensal'){
      api.team.setMonthlyMeta(cod, eqF.mes, val);
      if(val!=null&&!isNaN(val))nMensal++;
      if(cod===PROFILE.codigo && eqF.mes===curMes && val!=null&&!isNaN(val)){
        api.profile.update({meta:Math.round(val)});
      }
    } else if(inp.dataset.mkind==='camp'){
      api.team.setCampMeta(inp.dataset.camp, cod, val);
      if(val!=null&&!isNaN(val))nCamp++;
    }
  });
  updateSB();
  toast(`Metas salvas — ${nMensal} mensal${nMensal!==1?'is':''}, ${nCamp} de campanha`);
}

// ══════════════════════════════════
// METAS DOS SUPERVISORES (gerencial) — define meta do departamento + meta de cada supervisor
// ══════════════════════════════════

let supF = {mes:''};

function rMetasSupervisores(){
  if(!can('set_supervisor_meta'))return;
  const host=document.getElementById('metas-sup-body');if(!host)return;
  const meses=mesesOpts();
  if(!supF.mes)supF.mes=meses[0].v;
  const mesLbl=meses.find(m=>m.v===supF.mes)?.lbl||'';
  const fmtInp=v=>v==null||isNaN(v)||v===0?'':String(v);

  const deptMensal=DEPT_META_MENSAL[supF.mes]||0;

  const linhasSup=SUPERVISORS.map(s=>{
    const val=(SUP_METAS[s.cod]||{})[supF.mes];
    return `<tr>
      <td><strong>${s.nm}</strong></td>
      <td style="color:var(--muted);font-size:11px">${s.cod}</td>
      <td style="color:var(--slate)">${s.regional}</td>
      <td><input class="fi" type="number" min="0" step="10000" value="${fmtInp(val)}" placeholder="0" data-skind="mensal" data-cod="${s.cod}" oninput="updateSupSums()" style="max-width:200px;text-align:right"></td>
    </tr>`;
  }).join('');

  const campsHtml=CAMPANHAS.map(c=>{
    const deptCamp=DEPT_CAMP_META[c.k]||0;
    const rows=SUPERVISORS.map(s=>{
      const val=(SUP_CAMP_METAS[c.k]||{})[s.cod];
      return `<tr>
        <td><strong>${s.nm}</strong></td>
        <td style="color:var(--muted);font-size:11px">${s.cod}</td>
        <td style="color:var(--slate)">${s.regional}</td>
        <td><input class="fi" type="number" min="0" step="1000" value="${fmtInp(val)}" placeholder="0" data-skind="camp" data-camp="${c.k}" data-cod="${s.cod}" oninput="updateSupSums()" style="max-width:200px;text-align:right"></td>
      </tr>`;
    }).join('');
    return `
    <div class="card" style="margin-top:14px">
      <div class="card-hdr" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <span class="card-title"><span class="card-ic ci-a"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="var(--amb)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Campanha: ${c.nm}</span>
        <span style="font-size:11.5px;color:var(--muted)">${c.sub}</span>
      </div>
      <div style="padding:12px 16px;display:flex;gap:14px;align-items:flex-end;flex-wrap:wrap;border-bottom:1px solid var(--brd)">
        <div style="flex:0 0 260px"><div class="flbl">Meta do departamento (campanha)</div>
          <input class="fi" type="number" min="0" step="5000" value="${fmtInp(deptCamp)}" placeholder="0" data-dkind="camp" data-camp="${c.k}" oninput="updateSupSums()" style="text-align:right;font-weight:700">
        </div>
        <div style="flex:1;min-width:220px" id="sum-sup-camp-${c.k}"></div>
      </div>
      <table class="tbl">
        <thead><tr><th>Supervisor</th><th>Código</th><th>Regional</th><th style="text-align:right">Meta (R$)</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
  }).join('');

  host.innerHTML=`
    <div class="card" style="margin-bottom:14px">
      <div class="card-hdr">
        <span class="card-title"><span class="card-ic ci-g"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="4" stroke="var(--grn)" stroke-width="1.7"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" stroke="var(--grn)" stroke-width="1.7" stroke-linecap="round"/></svg></span>Filtros</span>
      </div>
      <div style="padding:14px 16px;display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end">
        <div style="flex:1;min-width:200px"><div class="flbl">Mês de referência</div>
          <select class="fi" onchange="supF.mes=this.value;rMetasSupervisores()">
            ${meses.map(m=>`<option value="${m.v}" ${supF.mes===m.v?'selected':''}>${m.lbl}</option>`).join('')}
          </select>
        </div>
        <div style="flex:0 0 auto;padding:0 4px;font-size:12px;color:var(--slate)">
          <strong>${SUPERVISORS.length}</strong> supervisores • mês <strong>${mesLbl}</strong>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-hdr" style="display:flex;justify-content:space-between;align-items:center"><span class="card-title"><span class="card-ic ci-b"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 14l3-4 3 2 3-5 3 3" stroke="var(--blu)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Meta Mensal do Departamento — ${mesLbl}</span></div>
      <div style="padding:12px 16px;display:flex;gap:14px;align-items:flex-end;flex-wrap:wrap;border-bottom:1px solid var(--brd)">
        <div style="flex:0 0 260px"><div class="flbl">Meta do departamento (mensal)</div>
          <input class="fi" type="number" min="0" step="50000" value="${fmtInp(deptMensal)}" placeholder="0" data-dkind="mensal" oninput="updateSupSums()" style="text-align:right;font-weight:700">
        </div>
        <div style="flex:1;min-width:220px" id="sum-sup-mensal"></div>
      </div>
      <table class="tbl">
        <thead><tr><th>Supervisor</th><th>Código</th><th>Regional</th><th style="text-align:right">Meta (R$)</th></tr></thead>
        <tbody>${linhasSup}</tbody>
      </table>
    </div>

    ${campsHtml}

    <div style="margin-top:14px;display:flex;justify-content:flex-end">
      <button class="btn btn-p btn-sm" onclick="saveMetasSupervisores()">Salvar Alterações</button>
    </div>`;

  updateSupSums();
}

function readSupSumMensal(){
  const host=document.getElementById('metas-sup-body');if(!host)return 0;
  let sum=0;
  host.querySelectorAll('input[data-skind="mensal"]').forEach(inp=>{
    const v=parseFloat(inp.value);if(!isNaN(v))sum+=v;
  });
  return sum;
}
function readSupSumCamp(ck){
  const host=document.getElementById('metas-sup-body');if(!host)return 0;
  let sum=0;
  host.querySelectorAll(`input[data-skind="camp"][data-camp="${ck}"]`).forEach(inp=>{
    const v=parseFloat(inp.value);if(!isNaN(v))sum+=v;
  });
  return sum;
}
function readDeptInput(selector){
  const el=document.querySelector(selector);if(!el)return 0;
  const v=parseFloat(el.value);return isNaN(v)?0:v;
}

function sumSupBadgeHTML(sum,target,lbls){
  const fmt=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const diff=sum-target;
  const ok=target>0&&sum>=target;
  const lbl=ok?'Soma dos supervisores atinge a meta do departamento':(target<=0?'Defina a meta do departamento':`Faltam ${fmt(Math.abs(diff))} para atingir a meta do departamento`);
  const color=ok?'var(--grn-d)':'var(--red)';
  const bg=ok?'var(--grn-xl)':'#fee2e2';
  const bd=ok?'rgba(30,107,52,.25)':'rgba(200,16,46,.2)';
  return `<div style="background:${bg};border:1px solid ${bd};border-radius:var(--rl);padding:10px 14px;font-size:12px;color:${color}">
    <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
      <span>${lbls.a}: <strong>${fmt(sum)}</strong></span>
      <span>${lbls.b}: <strong>${fmt(target)}</strong></span>
    </div>
    <div style="font-weight:700;margin-top:3px">${lbl}</div>
  </div>`;
}

function updateSupSums(){
  const host=document.getElementById('metas-sup-body');if(!host)return;
  const deptM=readDeptInput('input[data-dkind="mensal"]');
  const sumM=readSupSumMensal();
  const elM=document.getElementById('sum-sup-mensal');
  if(elM)elM.innerHTML=sumSupBadgeHTML(sumM,deptM,{a:'Soma dos supervisores',b:'Meta do departamento'});
  CAMPANHAS.forEach(c=>{
    const deptC=readDeptInput(`input[data-dkind="camp"][data-camp="${c.k}"]`);
    const sumC=readSupSumCamp(c.k);
    const el=document.getElementById('sum-sup-camp-'+c.k);
    if(el)el.innerHTML=sumSupBadgeHTML(sumC,deptC,{a:'Soma dos supervisores',b:'Meta do departamento'});
  });
}

function saveMetasSupervisores(){
  if(!can('set_supervisor_meta'))return denyRole();
  const host=document.getElementById('metas-sup-body');if(!host)return;
  const fmt=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});

  // Validação: soma dos supervisores deve atingir a meta do departamento
  const deptM=readDeptInput('input[data-dkind="mensal"]');
  if(deptM<=0){toast('Defina a meta mensal do departamento antes de salvar');return;}
  const sumM=readSupSumMensal();
  if(sumM<deptM){toast(`Meta mensal bloqueada — soma dos supervisores (${fmt(sumM)}) é menor que a meta do departamento (${fmt(deptM)})`);return;}

  for(const c of CAMPANHAS){
    const deptC=readDeptInput(`input[data-dkind="camp"][data-camp="${c.k}"]`);
    if(deptC<=0){toast(`Campanha ${c.nm}: defina a meta do departamento antes de salvar`);return;}
    const sumC=readSupSumCamp(c.k);
    if(sumC<deptC){toast(`Campanha ${c.nm} bloqueada — soma dos supervisores (${fmt(sumC)}) é menor que a meta do departamento (${fmt(deptC)})`);return;}
  }

  // Persistência
  api.department.setMonthlyMeta(supF.mes, deptM);
  host.querySelectorAll('input[data-skind="mensal"]').forEach(inp=>{
    const raw=inp.value.trim();
    const val=raw===''?null:parseFloat(raw);
    api.supervisors.setMonthlyMeta(inp.dataset.cod, supF.mes, val);
  });

  let nCamp=0;
  CAMPANHAS.forEach(c=>{
    const deptC=readDeptInput(`input[data-dkind="camp"][data-camp="${c.k}"]`);
    api.department.setCampMeta(c.k, deptC);
    host.querySelectorAll(`input[data-skind="camp"][data-camp="${c.k}"]`).forEach(inp=>{
      const raw=inp.value.trim();
      const val=raw===''?null:parseFloat(raw);
      api.supervisors.setCampMeta(c.k, inp.dataset.cod, val);
      if(val!=null&&!isNaN(val))nCamp++;
    });
  });

  toast(`Metas dos supervisores salvas — ${SUPERVISORS.length} mensais, ${nCamp} de campanha`);
}

// ══════════════════════════════════
// CAMPANHAS (gerencial) — criar/editar/remover campanhas de incentivo
// ══════════════════════════════════

const CAMP_TIPOS = {
  fat:    'Faturamento (R$)',
  qtd:    'Quantidade de unidades',
  linhas: 'Cobertura de linhas/categorias',
  rank:   'Ranking entre vendedores',
  cli:    'Nº de clientes atendidos',
};

const CAMP_FILTROS = {
  todos:    'Todos os produtos',
  forn:     'Por fornecedor',
  cat:      'Por categoria',
  sku:      'Por SKUs específicos',
};

// Estado do formulário de criação de campanha
let campForm = {k:'', nm:'', desc:'', tipo:'fat', filtro:'todos', filtroVal:'', ini:'', fim:'', def:0, premio:''};

function rCampanhas(){
  if(!can('create_campaign'))return;
  const host=document.getElementById('campanhas-body');if(!host)return;
  const fornOpts=[...new Set(PRODS.map(p=>p.forn).filter(Boolean))].sort();
  const catOpts=CATEGORIAS;

  const lista=CAMPANHAS.map(c=>{
    const tipoLbl=CAMP_TIPOS[c.tipo]||'—';
    const periodo=c.ini&&c.fim?`${c.ini} → ${c.fim}`:'Mensal (recorrente)';
    return `
    <div class="card" style="margin-bottom:12px">
      <div class="card-hdr" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <span class="card-title"><span class="card-ic ci-a"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="var(--amb)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${c.nm}</span>
        <div style="display:flex;gap:6px"><button class="btn btn-gl btn-xs" onclick="editCampanha('${c.k}')">Editar</button><button class="btn btn-gl btn-xs" onclick="removerCampanha('${c.k}')" style="color:var(--red)">Remover</button></div>
      </div>
      <div style="padding:12px 16px;font-size:12.5px;color:var(--slate);display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">
        <div><div style="font-size:10.5px;color:var(--muted);font-weight:600;text-transform:uppercase">Descrição</div><div>${c.sub||c.desc||'—'}</div></div>
        <div><div style="font-size:10.5px;color:var(--muted);font-weight:600;text-transform:uppercase">Tipo</div><div>${tipoLbl}</div></div>
        <div><div style="font-size:10.5px;color:var(--muted);font-weight:600;text-transform:uppercase">Filtro</div><div>${c.filtroLbl||'Todos'}</div></div>
        <div><div style="font-size:10.5px;color:var(--muted);font-weight:600;text-transform:uppercase">Período</div><div>${periodo}</div></div>
        <div><div style="font-size:10.5px;color:var(--muted);font-weight:600;text-transform:uppercase">Meta padrão</div><div>R$ ${(c.def||0).toLocaleString('pt-BR')}</div></div>
        ${c.premio?`<div style="grid-column:1/-1"><div style="font-size:10.5px;color:var(--muted);font-weight:600;text-transform:uppercase">Prêmio/Bonificação</div><div>${c.premio}</div></div>`:''}
      </div>
    </div>`;
  }).join('');

  const editing=campForm.k&&CAMPANHAS.some(c=>c.k===campForm.k);
  const filtroValField=()=>{
    if(campForm.filtro==='forn')return `<select class="fi" onchange="campForm.filtroVal=this.value"><option value="">Selecione fornecedor</option>${fornOpts.map(f=>`<option value="${f}" ${campForm.filtroVal===f?'selected':''}>${f}</option>`).join('')}</select>`;
    if(campForm.filtro==='cat')return `<select class="fi" onchange="campForm.filtroVal=this.value"><option value="">Selecione categoria</option>${catOpts.map(c=>`<option value="${c}" ${campForm.filtroVal===c?'selected':''}>${c}</option>`).join('')}</select>`;
    if(campForm.filtro==='sku')return `<input class="fi" type="text" value="${campForm.filtroVal||''}" oninput="campForm.filtroVal=this.value" placeholder="SKU1, SKU2, SKU3...">`;
    return `<input class="fi" type="text" value="Todos os produtos" disabled>`;
  };

  host.innerHTML=`
    <div class="card" style="margin-bottom:18px">
      <div class="card-hdr"><span class="card-title"><span class="card-ic ci-g"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="var(--grn)" stroke-width="2" stroke-linecap="round"/></svg></span>${editing?'Editar campanha':'Nova campanha'}</span></div>
      <div style="padding:16px 18px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">
        <div><div class="flbl">Nome da campanha *</div><input class="fi" type="text" value="${campForm.nm}" oninput="campForm.nm=this.value" placeholder="Ex: Blitz de Fim de Semana"></div>
        <div><div class="flbl">Tipo de medição *</div>
          <select class="fi" onchange="campForm.tipo=this.value">
            ${Object.entries(CAMP_TIPOS).map(([v,l])=>`<option value="${v}" ${campForm.tipo===v?'selected':''}>${l}</option>`).join('')}
          </select>
        </div>
        <div><div class="flbl">Filtro de produtos</div>
          <select class="fi" onchange="campForm.filtro=this.value;campForm.filtroVal='';rCampanhas()">
            ${Object.entries(CAMP_FILTROS).map(([v,l])=>`<option value="${v}" ${campForm.filtro===v?'selected':''}>${l}</option>`).join('')}
          </select>
        </div>
        <div><div class="flbl">Valor do filtro</div>${filtroValField()}</div>
        <div><div class="flbl">Data de início</div><input class="fi" type="date" value="${campForm.ini}" oninput="campForm.ini=this.value"></div>
        <div><div class="flbl">Data de término</div><input class="fi" type="date" value="${campForm.fim}" oninput="campForm.fim=this.value"></div>
        <div><div class="flbl">Meta padrão por vendedor (R$)</div><input class="fi" type="number" min="0" step="500" value="${campForm.def||''}" oninput="campForm.def=parseFloat(this.value)||0" placeholder="0" style="text-align:right"></div>
        <div style="grid-column:1/-1"><div class="flbl">Descrição / regra</div><input class="fi" type="text" value="${campForm.desc}" oninput="campForm.desc=this.value" placeholder="Ex: Faturar R$ 20k em cada uma das 5 linhas no mês"></div>
        <div style="grid-column:1/-1"><div class="flbl">Prêmio / bonificação</div><input class="fi" type="text" value="${campForm.premio}" oninput="campForm.premio=this.value" placeholder="Ex: R$ 500 + bônus de 0,2% sobre faturamento"></div>
      </div>
      <div style="padding:10px 18px 16px;display:flex;gap:8px;justify-content:flex-end;border-top:1px solid var(--brd)">
        ${editing?`<button class="btn btn-gl btn-sm" onclick="cancelCampanha()">Cancelar</button>`:''}
        <button class="btn btn-p btn-sm" onclick="saveCampanha()">${editing?'Salvar alterações':'Criar campanha'}</button>
      </div>
    </div>

    <div style="font-size:12px;font-weight:700;color:var(--slate);margin:0 2px 8px;letter-spacing:.02em">CAMPANHAS ATIVAS (${CAMPANHAS.length})</div>
    ${lista||`<div style="color:var(--muted);text-align:center;padding:24px;background:var(--bg);border:1px dashed var(--brd);border-radius:var(--rl)">Nenhuma campanha cadastrada</div>`}
  `;
}

function saveCampanha(){
  if(!can('create_campaign'))return denyRole();
  if(!campForm.nm.trim()){toast('Informe o nome da campanha');return;}
  if(!campForm.tipo){toast('Escolha o tipo de medição');return;}

  const filtroLbl=campForm.filtro==='todos'?'Todos os produtos'
    :campForm.filtro==='forn'?`Fornecedor: ${campForm.filtroVal||'—'}`
    :campForm.filtro==='cat'?`Categoria: ${campForm.filtroVal||'—'}`
    :campForm.filtro==='sku'?`SKUs: ${campForm.filtroVal||'—'}`:'—';

  const payload={
    nm: campForm.nm.trim(),
    sub: campForm.desc.trim()||filtroLbl,
    desc: campForm.desc.trim(),
    tipo: campForm.tipo,
    filtro: campForm.filtro,
    filtroVal: campForm.filtroVal,
    filtroLbl,
    ini: campForm.ini,
    fim: campForm.fim,
    def: Math.round(campForm.def||0),
    premio: campForm.premio.trim(),
  };

  if(campForm.k){
    if(api.campaigns.update(campForm.k, payload))toast(`Campanha "${payload.nm}" atualizada`);
  } else {
    api.campaigns.create(payload);
    toast(`Campanha "${payload.nm}" criada`);
  }
  campForm={k:'',nm:'',desc:'',tipo:'fat',filtro:'todos',filtroVal:'',ini:'',fim:'',def:0,premio:''};
  rCampanhas();
}

function editCampanha(k){
  const c=api.campaigns.get(k);if(!c)return;
  campForm={
    k:c.k, nm:c.nm||'', desc:c.desc||c.sub||'',
    tipo:c.tipo||'fat', filtro:c.filtro||'todos', filtroVal:c.filtroVal||'',
    ini:c.ini||'', fim:c.fim||'', def:c.def||0, premio:c.premio||'',
  };
  rCampanhas();
  window.scrollTo({top:0,behavior:'smooth'});
}

function cancelCampanha(){
  campForm={k:'',nm:'',desc:'',tipo:'fat',filtro:'todos',filtroVal:'',ini:'',fim:'',def:0,premio:''};
  rCampanhas();
}

function removerCampanha(k){
  if(!can('create_campaign'))return denyRole();
  const c=api.campaigns.get(k);if(!c)return;
  if(!confirm(`Remover a campanha "${c.nm}"? As metas associadas também serão removidas.`))return;
  api.campaigns.remove(k);
  toast(`Campanha "${c.nm}" removida`);
  rCampanhas();
}

// ══════════════════════════════════
// PERFIL
// ══════════════════════════════════
