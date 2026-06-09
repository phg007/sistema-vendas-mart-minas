// ════════════════════════════════════════════════════════════
// RECEBÍVEIS — Títulos em aberto, quitados e vencidos
//
// Gerado a partir de ORDERS (status del ou con) + entradas
// específicas de títulos vencidos para alertar o vendedor.
//
// Campos:
//   cl  — cliente
//   due — data de vencimento
//   val — valor do título (R$)
//   st  — status do recebível: pen (em aberto) | con (confirmado) | can (vencido) | del (quitado)
//   ord — pedido de origem
// ════════════════════════════════════════════════════════════

// Títulos derivados automaticamente dos pedidos faturados recentes.
// Datas de vencimento simulam prazos reais (28d, 14d, 7d etc).
let RECV = [
  // Pedidos confirmados/faturados — aguardando recebimento
  {cl:'Atacado Betim Sul',          due:'15/05', val:0, st:'con', ord:'MM-2850'},
  {cl:'Atacadão do Povo',            due:'03/05', val:0, st:'pen', ord:'MM-2849'},
  {cl:'Supermercado Pampulha Verde', due:'14/05', val:0, st:'con', ord:'MM-2848'},
  {cl:'Supermercado Central Ltda.',  due:'14/05', val:0, st:'con', ord:'MM-2847'},
  {cl:'Atacadão do Povo',            due:'01/05', val:0, st:'con', ord:'MM-2846'},
  {cl:'Distribuidora Noronha',       due:'02/05', val:0, st:'pen', ord:'MM-2845'},
  {cl:'Supermercado Estrela Dalva',  due:'14/05', val:0, st:'con', ord:'MM-2844'},
  {cl:'Supermercado Bairro Novo',    due:'13/05', val:0, st:'con', ord:'MM-2843'},
  {cl:'Restaurante Fogão de Lenha',  due:'29/04', val:0, st:'pen', ord:'MM-2842'},
  {cl:'Supermercado Sete Lagoas',    due:'10/05', val:0, st:'con', ord:'MM-2841'},
  {cl:'Conveniência Posto Shell Norte',due:'26/04',val:0,st:'con', ord:'MM-2840'},
  {cl:'Empório Gourmet BH',          due:'17/04', val:0, st:'del', ord:'MM-2839'},
  {cl:'Mercado Contagem Central',    due:'24/04', val:0, st:'del', ord:'MM-2838'},
  {cl:'Padaria Ponto do Pão',        due:'22/04', val:0, st:'del', ord:'MM-2836'},
  {cl:'Pizzaria Bella Napoli',       due:'22/04', val:0, st:'del', ord:'MM-2835'},
  {cl:'Atacadão do Povo',            due:'04/05', val:0, st:'pen', ord:'MM-2834'},
  {cl:'Atacado Betim Sul',           due:'04/05', val:0, st:'pen', ord:'MM-2833'},
  {cl:'Distribuidora Divinópolis',   due:'19/04', val:0, st:'pen', ord:'MM-2832'},
  {cl:'Supermercado Central Ltda.',  due:'30/04', val:0, st:'con', ord:'MM-2831'},
  {cl:'Supermercado Bairro Novo',    due:'30/04', val:0, st:'con', ord:'MM-2830'},

  // Títulos vencidos (alertas críticos para o financeiro)
  {cl:'Padaria Pão e Arte',          due:'24/03', val:1400, st:'can', ord:'MM-2815'},
  {cl:'Mercearia do Zé',             due:'05/04', val:980,  st:'can', ord:'MM-2810'},
  {cl:'Hotel Pousada do Lago',       due:'10/04', val:1250, st:'can', ord:'MM-2811'},
];

// ────────────────────────────────────────────────────────────
// Resolve valores dos títulos "pen/con/del" a partir do pedido.
// Títulos "can" (vencidos) usam valor fixo já definido acima
// (pedidos de origem podem não estar presentes em ORDERS atuais).
// ────────────────────────────────────────────────────────────
RECV = RECV.map(r => {
  if (r.val > 0) return r;
  const o = ORDERS.find(x => x.id === r.ord);
  return { ...r, val: o ? o.val : 0 };
});
