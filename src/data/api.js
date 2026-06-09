// ════════════════════════════════════════════════════════════
// API FACADE — Camada de acesso a dados
//
// Ponto ÚNICO para leitura e escrita de dados de domínio.
// Hoje opera sobre arrays em memória (CLIENTS, ORDERS, PRODS...).
// Quando migrar para o ERP/Supabase, SÓ este arquivo muda:
// cada função vira async e faz fetch/RPC; a UI só precisa de await.
//
// Convenção:
//   - Leituras retornam cópia (slice/spread) quando possível,
//     evitando mutação acidental do estado.
//   - Escritas retornam a entidade resultante (ou null se falhar).
//   - IDs/chaves são gerados aqui, não na UI.
//
// Ver docs/SCHEMA.md para o shape de cada entidade.
// ════════════════════════════════════════════════════════════

const api = {

  // ───────── CLIENTES ─────────
  clients: {
    list(){ return CLIENTS.slice(); },
    get(id){ return CLIENTS.find(c => c.id === id) || null; },
    search(q){
      if(!q) return CLIENTS.slice();
      const s = q.toLowerCase();
      return CLIENTS.filter(c =>
        c.nm.toLowerCase().includes(s) || (c.doc||'').includes(q)
      );
    },
    create(data){
      const id = Math.max(0, ...CLIENTS.map(c => c.id)) + 1;
      const cli = {
        id, nm:data.nm, doc:data.doc||'—', cv:data.cv||'C',
        ld:0, tk:0, tot:0, seg:data.seg||'Mercearia',
        tip:data.tip||'Novo cliente — histórico em construção.',
        inativo:false, cred:+data.cred||2000,
        addr:data.addr||'—', tel:data.tel||'—',
        obs:data.obs||'', cid_mun:data.cid_mun||'', pay_def:data.pay_def||'av',
      };
      CLIENTS.push(cli);
      return cli;
    },
    update(id, patch){
      const c = CLIENTS.find(x => x.id === id);
      if(!c) return null;
      Object.assign(c, patch);
      return c;
    },
    setObs(id, obs){ return this.update(id, {obs}); },
    // Chamado após confirmação de pedido — zera dias sem comprar e incrementa histórico.
    registerOrder(id){
      const c = CLIENTS.find(x => x.id === id);
      if(!c) return null;
      c.ld = 0; c.tot = (c.tot||0) + 1; c.inativo = false;
      return c;
    },
  },

  // ───────── PEDIDOS ─────────
  orders: {
    list(filter){
      if(!filter) return ORDERS.slice();
      return ORDERS.filter(o => o.st === filter);
    },
    get(id){ return ORDERS.find(o => o.id === id) || null; },
    listByClient(cid){ return ORDERS.filter(o => o.cid === cid); },
    pendingCount(){ return ORDERS.filter(o => o.st === 'pen').length; },
    nextId(){
      const maxN = Math.max(0, ...ORDERS.map(o => parseInt(String(o.id).split('-')[1])||0));
      return 'MM-' + (maxN + 1);
    },
    create(data){
      const id = this.nextId();
      const cli = api.clients.get(data.cid) || {nm:'—'};
      const order = {
        id, cid:data.cid, cl:cli.nm,
        items:data.items||[], val:+data.val||0,
        pay:data.pay||'', del:data.del||'',
        st:'pen', dt:'Hoje', disc:+data.disc||0,
        obs:data.obs||'', loja:data.loja||'',
      };
      ORDERS.unshift(order);
      return order;
    },
    advance(id){
      const o = ORDERS.find(x => x.id === id); if(!o) return null;
      const flow = {pen:'con', con:'pro', pro:'del'};
      if(flow[o.st]) o.st = flow[o.st];
      return o;
    },
    setStatus(id, st){
      const o = ORDERS.find(x => x.id === id); if(!o) return null;
      o.st = st; return o;
    },
    cancel(id){ return this.setStatus(id, 'can'); },
  },

  // ───────── PRODUTOS ─────────
  products: {
    list(){ return PRODS.slice(); },
    get(sku){ return PRODS.find(p => p.sku === sku) || null; },
    search(q){
      if(!q) return PRODS.slice();
      const s = q.toLowerCase();
      return PRODS.filter(p => p.nm.toLowerCase().includes(s) || p.sku.toLowerCase().includes(s));
    },
    byCategory(cat){ return PRODS.filter(p => p.cat === cat); },
    bySupplier(forn){ return PRODS.filter(p => p.forn === forn); },
    decrementStock(sku, qty){
      const p = PRODS.find(x => x.sku === sku); if(!p) return null;
      p.stk = Math.max(0, (p.stk||0) - (+qty||0));
      return p;
    },
    // Lista única de fornecedores (para filtros de campanha)
    suppliers(){
      return [...new Set(PRODS.map(p => p.forn).filter(Boolean))].sort();
    },
  },

  // ───────── RECEBÍVEIS ─────────
  receivables: {
    list(){ return RECV.slice(); },
    get(ord){ return RECV.find(r => r.ord === ord) || null; },
    overdueTotal(){ return RECV.filter(r => r.st === 'can').reduce((s,r) => s + r.val, 0); },
    openTotal(){ return RECV.reduce((s,r) => s + r.val, 0); },
    setStatus(ord, st){
      const r = RECV.find(x => x.ord === ord); if(!r) return null;
      r.st = st; return r;
    },
    settle(ord){ return this.setStatus(ord, 'del'); },
  },

  // ───────── PERFIL ─────────
  profile: {
    get(){ return PROFILE; },
    update(patch){
      Object.assign(PROFILE, patch);
      return PROFILE;
    },
    addRevenue(val){
      PROFILE.fat = (PROFILE.fat||0) + (+val||0);
      return PROFILE;
    },
  },

  // ───────── EQUIPE (vendedores) ─────────
  team: {
    list(){ return TEAM.slice(); },
    get(cod){ return TEAM.find(v => v.cod === cod) || null; },
    listByStore(lojaN){ return TEAM.filter(v => v.loja === lojaN); },
    // Metas mensais: TEAM_METAS[cod][YYYY-MM] = valor
    getMonthlyMeta(cod, mes){ return (TEAM_METAS[cod]||{})[mes] || 0; },
    setMonthlyMeta(cod, mes, val){
      if(!TEAM_METAS[cod]) TEAM_METAS[cod] = {};
      if(val == null || isNaN(val)) delete TEAM_METAS[cod][mes];
      else TEAM_METAS[cod][mes] = Math.round(val);
      return TEAM_METAS[cod][mes] || 0;
    },
    // Metas de campanha: CAMP_METAS_TEAM[campKey][cod] = valor
    getCampMeta(campK, cod){ return (CAMP_METAS_TEAM[campK]||{})[cod] || 0; },
    setCampMeta(campK, cod, val){
      if(!CAMP_METAS_TEAM[campK]) CAMP_METAS_TEAM[campK] = {};
      if(val == null || isNaN(val)) delete CAMP_METAS_TEAM[campK][cod];
      else CAMP_METAS_TEAM[campK][cod] = Math.round(val);
      return CAMP_METAS_TEAM[campK][cod] || 0;
    },
  },

  // ───────── SUPERVISORES ─────────
  supervisors: {
    list(){ return SUPERVISORS.slice(); },
    get(cod){ return SUPERVISORS.find(s => s.cod === cod) || null; },
    getMonthlyMeta(cod, mes){ return (SUP_METAS[cod]||{})[mes] || 0; },
    setMonthlyMeta(cod, mes, val){
      if(!SUP_METAS[cod]) SUP_METAS[cod] = {};
      if(val == null || isNaN(val)) delete SUP_METAS[cod][mes];
      else SUP_METAS[cod][mes] = Math.round(val);
      return SUP_METAS[cod][mes] || 0;
    },
    getCampMeta(campK, cod){ return (SUP_CAMP_METAS[campK]||{})[cod] || 0; },
    setCampMeta(campK, cod, val){
      if(!SUP_CAMP_METAS[campK]) SUP_CAMP_METAS[campK] = {};
      if(val == null || isNaN(val)) delete SUP_CAMP_METAS[campK][cod];
      else SUP_CAMP_METAS[campK][cod] = Math.round(val);
      return SUP_CAMP_METAS[campK][cod] || 0;
    },
  },

  // ───────── DEPARTAMENTO (gerencial) ─────────
  department: {
    getMonthlyMeta(mes){ return DEPT_META_MENSAL[mes] || 0; },
    setMonthlyMeta(mes, val){
      DEPT_META_MENSAL[mes] = Math.round(val||0);
      return DEPT_META_MENSAL[mes];
    },
    getCampMeta(campK){ return DEPT_CAMP_META[campK] || 0; },
    setCampMeta(campK, val){
      DEPT_CAMP_META[campK] = Math.round(val||0);
      return DEPT_CAMP_META[campK];
    },
  },

  // ───────── CAMPANHAS ─────────
  campaigns: {
    list(){ return CAMPANHAS.slice(); },
    get(k){ return CAMPANHAS.find(c => c.k === k) || null; },
    create(data){
      const k = 'c' + Date.now().toString(36);
      const c = {k, ...data};
      CAMPANHAS.push(c);
      if(!CAMP_METAS_TEAM[k]) CAMP_METAS_TEAM[k] = {};
      if(!SUP_CAMP_METAS[k]) SUP_CAMP_METAS[k] = {};
      if(DEPT_CAMP_META[k] == null) DEPT_CAMP_META[k] = 0;
      return c;
    },
    update(k, patch){
      const i = CAMPANHAS.findIndex(c => c.k === k);
      if(i < 0) return null;
      CAMPANHAS[i] = {...CAMPANHAS[i], ...patch};
      return CAMPANHAS[i];
    },
    remove(k){
      const i = CAMPANHAS.findIndex(c => c.k === k);
      if(i < 0) return false;
      CAMPANHAS.splice(i, 1);
      delete CAMP_METAS_TEAM[k];
      delete SUP_CAMP_METAS[k];
      delete DEPT_CAMP_META[k];
      return true;
    },
  },

  // ───────── AGENDA ─────────
  agenda: {
    list(){ return AGENDA.slice(); },
    add(entry){
      AGENDA.push({
        time:entry.time||'09:00',
        cl:entry.cl||'Geral',
        type:entry.type||'Lembrete',
        note:entry.note||'',
        done:false,
        prio:entry.prio||'normal',
      });
      AGENDA.sort((a,b) => a.time.localeCompare(b.time));
      return AGENDA.slice();
    },
    setDone(idx, done){
      if(AGENDA[idx]) AGENDA[idx].done = !!done;
      return AGENDA[idx] || null;
    },
    remove(idx){
      if(idx < 0 || idx >= AGENDA.length) return false;
      AGENDA.splice(idx, 1);
      return true;
    },
  },

  // ───────── NOTIFICAÇÕES ─────────
  notifications: {
    list(){ return NOTIFS.slice(); },
    clear(){ NOTIFS.length = 0; return true; },
  },

  // ───────── LEADS (oportunidades) ─────────
  leads: {
    list(filter){
      if(!filter) return LEADS.slice();
      return LEADS.filter(l => l.status === filter || l.origem === filter);
    },
    get(id){ return LEADS.find(l => l.id === id) || null; },
    countByStatus(s){ return LEADS.filter(l => l.status === s).length; },
    update(id, patch){
      const l = LEADS.find(x => x.id === id);
      if(!l) return null;
      Object.assign(l, patch);
      return l;
    },
    setStatus(id, status, resultado){
      const l = LEADS.find(x => x.id === id);
      if(!l) return null;
      l.status = status;
      if(status === 'concluido' || status === 'descartado'){
        l.dtConcluido = new Date().toISOString().slice(0,10);
        if(resultado) l.resultado = resultado;
      } else {
        l.dtConcluido = null;
        l.resultado = '';
      }
      return l;
    },
    setObs(id, obs){
      const l = LEADS.find(x => x.id === id);
      if(!l) return null;
      l.obs = obs;
      if(l.status === 'novo' && obs.trim()) l.status = 'contato';
      return l;
    },
  },

  // ───────── LOJAS ─────────
  stores: {
    list(){ return LOJAS.slice(); },
    get(n){ return LOJAS.find(l => l.n === n) || null; },
    // Lojas efetivamente usadas pela equipe
    listUsedByTeam(){
      const usadas = new Set(TEAM.map(t => t.loja));
      return LOJAS.filter(l => usadas.has(l.n));
    },
  },

  // ───────── ESTATÍSTICAS (leituras compostas frequentes) ─────────
  stats: {
    ordersPending(){ return ORDERS.filter(o => o.st === 'pen').length; },
    ordersValid(){ return ORDERS.filter(o => o.st !== 'can').length; },
    inactiveClients(){ return CLIENTS.filter(c => c.ld >= 15); },
    inactivePotential(){
      return CLIENTS.filter(c => c.ld >= 15).reduce((s,c) => s + (c.tk||0), 0);
    },
    metaProgress(){
      const meta = PROFILE.meta||1;
      return {
        fat: PROFILE.fat||0,
        meta,
        pct: Math.round(((PROFILE.fat||0)/meta)*100),
      };
    },
  },
};
