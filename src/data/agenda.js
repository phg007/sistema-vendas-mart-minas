// ════════════════════════════════════════════════════════════
// AGENDA DO DIA — Compromissos, ligações e follow-ups
//
// Tipos: Visita | Visita urgente | Ligação | Cobrança |
//        Follow-up | Entrega confirmada | Reunião | Lembrete
// Prioridade: urgente | normal | baixa
// ════════════════════════════════════════════════════════════

let AGENDA = [
  {time:'08:00', cl:'Geral',                        type:'Lembrete',
   note:'Verificar relatório de inadimplência com o financeiro antes das visitas',
   done:true,  prio:'normal'},

  {time:'09:00', cl:'Atacadão do Povo',             type:'Visita',
   note:'Renovação mensal — verificar estoque de arroz e fechar pedido de óleo',
   done:true,  prio:'normal'},

  {time:'10:30', cl:'Supermercado Central',         type:'Entrega confirmada',
   note:'Pedido MM-2847 — confirmar horário de entrega com o cliente',
   done:false, prio:'normal'},

  {time:'11:00', cl:'Supermercado Pampulha Verde',  type:'Ligação',
   note:'Proposta de ponta de gôndola e nova linha de cafés especiais',
   done:false, prio:'normal'},

  {time:'13:00', cl:'Mercado Bom Preço',            type:'Visita urgente',
   note:'Cliente em risco de churn (32 dias sem pedido) — reativar com prioridade',
   done:false, prio:'urgente'},

  {time:'14:30', cl:'Distribuidora Noronha',        type:'Follow-up',
   note:'Confirmar condição de pagamento 14 dias e prazo de entrega',
   done:false, prio:'normal'},

  {time:'15:30', cl:'Mercearia do Zé',              type:'Cobrança',
   note:'Título MM-2810 vencido há 13 dias — negociar quitação',
   done:false, prio:'urgente'},

  {time:'16:00', cl:'Hotel Pousada do Lago',        type:'Cobrança',
   note:'Título MM-2811 vencido — enviar 2ª via do boleto',
   done:false, prio:'urgente'},

  {time:'17:00', cl:'Padaria Ponto do Pão',         type:'Ligação',
   note:'Apresentar cotação de achocolatados e biscoitos da linha matinal',
   done:false, prio:'baixa'},

  {time:'17:45', cl:'Geral',                        type:'Reunião',
   note:'Alinhamento semanal com o supervisor Rafael — fechamento de resultados',
   done:false, prio:'normal'},
];
