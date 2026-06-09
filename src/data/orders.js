// ════════════════════════════════════════════════════════════
// PEDIDOS — Mart Minas Atacado e Varejo
//
// O valor (val) e a razão social (cl) são calculados a partir
// de CLIENTS e PRODS para garantir coerência com o catálogo.
// Basta declarar items, desconto e cliente.
//
// Status: pen | con | pro | del | can
// ════════════════════════════════════════════════════════════

const ORDERS_RAW = [
  // ───────── HOJE ─────────
  {id:'MM-2850', cid:14, dt:'Hoje', st:'con', pay:'30/60 dias', del:'1 dia útil', disc:8, loja:'CD Betim',
   obs:'Entrega pela manhã — portão dos fundos',
   items:[
     {sku:'ARR-TIO-5KG',qty:100},{sku:'ARR-CAM-5KG',qty:60},{sku:'FEI-CHI-1KG',qty:80},
     {sku:'OLE-SOY-900',qty:100},{sku:'ACU-UNI-5KG',qty:50},{sku:'SAB-OMO-1KG',qty:40},
     {sku:'ENE-BAL-269',qty:120},{sku:'ENE-BAL-2L',qty:30},
   ]},

  {id:'MM-2849', cid:4, dt:'Hoje', st:'pen', pay:'30/60 dias', del:'1 dia útil', disc:7, loja:'CD Contagem',
   obs:'Confirmar volume de arroz antes do faturamento',
   items:[
     {sku:'ARR-TIO-5KG',qty:80},{sku:'OLE-SOY-900',qty:60},{sku:'FEI-CHI-1KG',qty:50},
     {sku:'CAF-PIL-500',qty:30},{sku:'PAP-NEV-12',qty:25},
   ]},

  {id:'MM-2848', cid:13, dt:'Hoje', st:'con', pay:'28 dias', del:'2–3 dias úteis', disc:5, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'ARR-TIO-5KG',qty:40},{sku:'FEI-CHI-1KG',qty:30},{sku:'SAB-OMO-1KG',qty:25},
     {sku:'DET-YPE-500',qty:50},{sku:'PAP-NEV-12',qty:20},{sku:'LEI-ITA-1L',qty:60},
   ]},

  {id:'MM-2847', cid:1, dt:'Hoje', st:'con', pay:'28 dias', del:'2–3 dias úteis', disc:5, loja:'Loja Centro BH',
   obs:'Entregar pela manhã',
   items:[
     {sku:'ARR-TIO-5KG',qty:60},{sku:'FEI-CHI-1KG',qty:40},{sku:'OLE-SOY-900',qty:40},
     {sku:'SAB-OMO-1KG',qty:30},{sku:'DES-SOL-500',qty:30},{sku:'PAP-NEV-12',qty:20},
     {sku:'ALV-QBO-2L',qty:25},{sku:'DET-YPE-500',qty:50},{sku:'ENE-BAL-269',qty:72},
   ]},

  // ───────── ONTEM ─────────
  {id:'MM-2846', cid:4, dt:'Ontem', st:'del', pay:'30/60 dias', del:'1 dia útil', disc:8, loja:'CD Contagem',
   obs:'',
   items:[
     {sku:'ARR-TIO-5KG',qty:80},{sku:'OLE-SOY-900',qty:60},{sku:'FEI-CHI-1KG',qty:50},
     {sku:'CAF-PIL-500',qty:25},{sku:'ACU-UNI-5KG',qty:30},{sku:'ENE-BAL-473',qty:48},
   ]},

  {id:'MM-2845', cid:3, dt:'Ontem', st:'pen', pay:'14 dias', del:'2–3 dias úteis', disc:3, loja:'CD Contagem',
   obs:'',
   items:[
     {sku:'DET-YPE-500',qty:100},{sku:'AMA-INV-2L',qty:30},{sku:'DES-SOL-500',qty:40},
     {sku:'ESP-BOM-3UN',qty:60},
   ]},

  {id:'MM-2844', cid:24, dt:'Ontem', st:'con', pay:'28 dias', del:'2–3 dias úteis', disc:5, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'CAF-PIL-500',qty:40},{sku:'CAF-MEL-500',qty:30},{sku:'ACU-UNI-5KG',qty:25},
     {sku:'LEI-ITA-1L',qty:80},{sku:'BIS-MAR-400',qty:60},
   ]},

  // ───────── 15/04 ─────────
  {id:'MM-2843', cid:9, dt:'15/04', st:'del', pay:'28 dias', del:'1 dia útil', disc:5, loja:'Loja Venda Nova',
   obs:'',
   items:[
     {sku:'ARR-TIO-5KG',qty:50},{sku:'OLE-SOY-900',qty:40},{sku:'PAP-NEV-12',qty:25},
     {sku:'SAB-OMO-1KG',qty:20},{sku:'REF-COC-2L',qty:60},
   ]},

  {id:'MM-2842', cid:18, dt:'15/04', st:'del', pay:'14 dias', del:'2 dias úteis', disc:4, loja:'Loja Centro BH',
   obs:'Restaurante — entrega antes das 10h',
   items:[
     {sku:'ARR-TIO-5KG',qty:30},{sku:'FEI-CHI-1KG',qty:25},{sku:'OLE-SOY-900',qty:40},
     {sku:'SAL-CIS-1KG',qty:20},{sku:'MOL-POM-340',qty:60},
   ]},

  // ───────── 12/04 ─────────
  {id:'MM-2841', cid:20, dt:'12/04', st:'del', pay:'28 dias', del:'2 dias úteis', disc:6, loja:'CD Contagem',
   obs:'Sete Lagoas — frete consolidado',
   items:[
     {sku:'ARR-TIO-5KG',qty:60},{sku:'FEI-CHI-1KG',qty:40},{sku:'OLE-SOY-900',qty:50},
     {sku:'CAF-PIL-500',qty:30},{sku:'PAP-NEV-12',qty:25},{sku:'SAB-OMO-1KG',qty:30},
   ]},

  {id:'MM-2840', cid:25, dt:'12/04', st:'del', pay:'14 dias', del:'1 dia útil', disc:3, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'REF-COC-2L',qty:48},{sku:'REF-GUR-2L',qty:36},{sku:'CER-BRA-350',qty:12},
     {sku:'BIS-MAR-400',qty:30},{sku:'AGU-MIN-500',qty:20},{sku:'ENE-BAL-269',qty:96},
   ]},

  // ───────── 10/04 ─────────
  {id:'MM-2839', cid:6, dt:'10/04', st:'del', pay:'7 dias', del:'2 dias úteis', disc:3, loja:'Loja Centro BH',
   obs:'Empório gourmet — atenção à apresentação',
   items:[
     {sku:'CAF-PIL-500',qty:20},{sku:'CAF-MEL-500',qty:20},{sku:'CAF-3CO-500',qty:15},
     {sku:'ACU-UNI-5KG',qty:10},{sku:'LEI-COM-1L',qty:30},
   ]},

  {id:'MM-2838', cid:15, dt:'10/04', st:'del', pay:'14 dias', del:'2 dias úteis', disc:4, loja:'CD Contagem',
   obs:'',
   items:[
     {sku:'SHA-SED-400',qty:30},{sku:'CON-SED-200',qty:30},{sku:'SAB-DOV-90',qty:60},
     {sku:'CRE-COL-90',qty:40},{sku:'PAP-NEV-12',qty:20},
   ]},

  {id:'MM-2837', cid:10, dt:'10/04', st:'can', pay:'14 dias', del:'2 dias úteis', disc:0, loja:'Loja Centro BH',
   obs:'Cancelado: cliente solicitou adiamento',
   items:[
     {sku:'OLE-SOY-900',qty:20},{sku:'SAL-CIS-1KG',qty:15},{sku:'MOL-POM-340',qty:30},
   ]},

  // ───────── 08/04 ─────────
  {id:'MM-2836', cid:29, dt:'08/04', st:'del', pay:'14 dias', del:'2 dias úteis', disc:3, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'FAR-DON-1KG',qty:50},{sku:'ACU-UNI-5KG',qty:20},{sku:'ACH-NES-400',qty:30},
     {sku:'LEI-COM-1L',qty:25},{sku:'BIS-CRC-400',qty:40},
   ]},

  {id:'MM-2835', cid:27, dt:'08/04', st:'del', pay:'14 dias', del:'2 dias úteis', disc:3, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'FAR-DON-1KG',qty:30},{sku:'MOL-POM-340',qty:48},{sku:'OLE-LIZ-900',qty:24},
     {sku:'SAL-CIS-1KG',qty:15},
   ]},

  // ───────── 05/04 ─────────
  {id:'MM-2834', cid:4, dt:'05/04', st:'del', pay:'30/60 dias', del:'1 dia útil', disc:8, loja:'CD Contagem',
   obs:'',
   items:[
     {sku:'ARR-TIO-5KG',qty:100},{sku:'FEI-CHI-1KG',qty:60},{sku:'OLE-SOY-900',qty:80},
     {sku:'ACU-UNI-5KG',qty:40},{sku:'PAP-NEV-12',qty:40},{sku:'SAB-OMO-1KG',qty:35},
   ]},

  {id:'MM-2833', cid:14, dt:'05/04', st:'del', pay:'30/60 dias', del:'1 dia útil', disc:7, loja:'CD Betim',
   obs:'',
   items:[
     {sku:'REF-COC-2L',qty:96},{sku:'REF-GUR-2L',qty:72},{sku:'CER-BRA-350',qty:20},
     {sku:'CER-SKO-350',qty:20},{sku:'AGU-MIN-500',qty:48},
   ]},

  {id:'MM-2832', cid:21, dt:'05/04', st:'del', pay:'14 dias', del:'3 dias úteis', disc:5, loja:'CD Betim',
   obs:'Divinópolis — roteiro quinzenal',
   items:[
     {sku:'ARR-TIO-5KG',qty:40},{sku:'FEI-CHI-1KG',qty:30},{sku:'OLE-SOY-900',qty:40},
     {sku:'DET-YPE-500',qty:60},{sku:'PAP-NEV-12',qty:20},
   ]},

  // ───────── 02/04 ─────────
  {id:'MM-2831', cid:1, dt:'02/04', st:'del', pay:'28 dias', del:'2 dias úteis', disc:5, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'ARR-TIO-5KG',qty:50},{sku:'FEI-CHI-1KG',qty:35},{sku:'OLE-SOY-900',qty:35},
     {sku:'SAB-OMO-1KG',qty:25},{sku:'DET-YPE-500',qty:40},{sku:'PAP-NEV-12',qty:20},
   ]},

  {id:'MM-2830', cid:9, dt:'02/04', st:'del', pay:'28 dias', del:'1 dia útil', disc:5, loja:'Loja Venda Nova',
   obs:'',
   items:[
     {sku:'ARR-TIO-5KG',qty:45},{sku:'OLE-SOY-900',qty:40},{sku:'CAF-PIL-500',qty:20},
     {sku:'PAP-NEV-12',qty:22},{sku:'SAB-OMO-1KG',qty:20},{sku:'REF-COC-2L',qty:48},
   ]},

  {id:'MM-2829', cid:13, dt:'02/04', st:'del', pay:'28 dias', del:'2 dias úteis', disc:5, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'ARR-TIO-5KG',qty:40},{sku:'FEI-CHI-1KG',qty:30},{sku:'OLE-SOY-900',qty:30},
     {sku:'LEI-ITA-1L',qty:80},{sku:'PAP-NEV-12',qty:20},
   ]},

  // ───────── 28/03 ─────────
  {id:'MM-2828', cid:24, dt:'28/03', st:'del', pay:'28 dias', del:'2 dias úteis', disc:5, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'CAF-PIL-500',qty:30},{sku:'CAF-MEL-500',qty:25},{sku:'ACU-UNI-5KG',qty:25},
     {sku:'LEI-ITA-1L',qty:90},{sku:'BIS-MAR-400',qty:50},{sku:'ACH-NES-400',qty:30},
   ]},

  {id:'MM-2827', cid:12, dt:'28/03', st:'del', pay:'7 dias', del:'1 dia útil', disc:2, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'REF-COC-2L',qty:24},{sku:'REF-GUR-2L',qty:18},{sku:'BIS-MAR-400',qty:24},
     {sku:'SAL-CIS-1KG',qty:12},
   ]},

  {id:'MM-2826', cid:5, dt:'28/03', st:'del', pay:'7 dias', del:'1 dia útil', disc:0, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'ARR-TIO-5KG',qty:10},{sku:'FEI-CHI-1KG',qty:8},{sku:'OLE-SOY-900',qty:12},
     {sku:'SAB-OMO-1KG',qty:8},
   ]},

  // ───────── 25/03 ─────────
  {id:'MM-2825', cid:4, dt:'25/03', st:'del', pay:'30/60 dias', del:'1 dia útil', disc:8, loja:'CD Contagem',
   obs:'',
   items:[
     {sku:'ARR-TIO-5KG',qty:120},{sku:'ARR-CAM-5KG',qty:60},{sku:'FEI-CHI-1KG',qty:80},
     {sku:'OLE-SOY-900',qty:100},{sku:'ACU-UNI-5KG',qty:50},
   ]},

  {id:'MM-2824', cid:20, dt:'25/03', st:'del', pay:'28 dias', del:'2 dias úteis', disc:6, loja:'CD Contagem',
   obs:'',
   items:[
     {sku:'ARR-TIO-5KG',qty:50},{sku:'FEI-CHI-1KG',qty:35},{sku:'OLE-SOY-900',qty:40},
     {sku:'PAP-NEV-12',qty:25},{sku:'SAB-OMO-1KG',qty:25},
   ]},

  {id:'MM-2823', cid:8, dt:'25/03', st:'del', pay:'À vista', del:'1 dia útil', disc:2, loja:'Loja Venda Nova',
   obs:'',
   items:[
     {sku:'DET-LIX-500',qty:40},{sku:'SAB-TIX-1KG',qty:12},{sku:'PAP-NEV-12',qty:15},
     {sku:'ESP-BOM-3UN',qty:20},
   ]},

  // ───────── 20/03 ─────────
  {id:'MM-2822', cid:7, dt:'20/03', st:'del', pay:'7 dias', del:'2 dias úteis', disc:3, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'FAR-DON-1KG',qty:40},{sku:'ACU-UNI-5KG',qty:20},{sku:'LEI-ITA-1L',qty:50},
     {sku:'ACH-NES-400',qty:20},
   ]},

  {id:'MM-2821', cid:30, dt:'20/03', st:'del', pay:'14 dias', del:'3 dias úteis', disc:5, loja:'CD Contagem',
   obs:'Pedido inicial — petshop',
   items:[
     {sku:'RAC-PED-10K',qty:6},{sku:'RAC-WHI-10K',qty:4},{sku:'SAC-LIX-100',qty:10},
   ]},

  {id:'MM-2820', cid:17, dt:'20/03', st:'del', pay:'14 dias', del:'2 dias úteis', disc:4, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'COP-DES-180',qty:20},{sku:'FIL-PVC-30M',qty:15},{sku:'SAC-LIX-100',qty:25},
     {sku:'DET-YPE-500',qty:30},
   ]},

  // ───────── 15/03 ─────────
  {id:'MM-2819', cid:28, dt:'15/03', st:'del', pay:'28 dias', del:'3 dias úteis', disc:6, loja:'CD Betim',
   obs:'Juiz de Fora — consolidar com rota JF',
   items:[
     {sku:'ARR-TIO-5KG',qty:55},{sku:'FEI-CHI-1KG',qty:40},{sku:'OLE-SOY-900',qty:45},
     {sku:'SAB-OMO-1KG',qty:25},{sku:'PAP-NEV-12',qty:25},
   ]},

  {id:'MM-2818', cid:6, dt:'15/03', st:'del', pay:'7 dias', del:'2 dias úteis', disc:3, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'CAF-PIL-500',qty:15},{sku:'CAF-MEL-500',qty:15},{sku:'ACU-UNI-5KG',qty:10},
     {sku:'LEI-COM-1L',qty:20},
   ]},

  {id:'MM-2817', cid:23, dt:'15/03', st:'del', pay:'À vista', del:'1 dia útil', disc:0, loja:'Loja Centro BH',
   obs:'',
   items:[
     {sku:'REF-COC-2L',qty:12},{sku:'SUC-DEV-1L',qty:12},{sku:'BIS-MAR-400',qty:18},
   ]},

  // ───────── 10/03 ─────────
  {id:'MM-2816', cid:2, dt:'10/03', st:'can', pay:'28 dias', del:'2 dias úteis', disc:5, loja:'Loja Centro BH',
   obs:'Cancelado pelo cliente — solicitou adiamento indefinido',
   items:[
     {sku:'ARR-TIO-5KG',qty:30},{sku:'FEI-CHI-1KG',qty:25},{sku:'OLE-SOY-900',qty:25},
     {sku:'SAB-OMO-1KG',qty:15},
   ]},

  {id:'MM-2815', cid:7, dt:'10/03', st:'can', pay:'7 dias', del:'2 dias úteis', disc:0, loja:'Loja Centro BH',
   obs:'Padaria Pão e Arte — cancelado por inadimplência anterior',
   items:[
     {sku:'FAR-DON-1KG',qty:25},{sku:'ACU-UNI-5KG',qty:10},
   ]},
];

// ────────────────────────────────────────────────────────────
// Resolve valores a partir do catálogo e nome do cliente.
// Mantém ORDERS como `let` para permitir mutação (confirmar, cancelar, etc).
// ────────────────────────────────────────────────────────────
let ORDERS = ORDERS_RAW.map(o => {
  const cli = CLIENTS.find(c => c.id === o.cid);
  const sub = o.items.reduce((s, i) => {
    const p = PRODS.find(x => x.sku === i.sku);
    return s + (p ? p.pr * i.qty : 0);
  }, 0);
  const val = +(sub * (1 - (o.disc || 0) / 100)).toFixed(2);
  return { ...o, cl: cli ? cli.nm : '—', val };
});
