// ════════════════════════════════════════════════════════════
// NOTIFICAÇÕES — Alertas exibidos no sininho do topbar
//
// bg  — cor de fundo do ícone
// ttl — título
// sb  — subtítulo
// tm  — há quanto tempo
// fn  — ação ao clicar
// ════════════════════════════════════════════════════════════

const NOTIFS = [
  {bg:'var(--blu-l)', ttl:'Nova oportunidade — Empório Santa Luzia',
   sb:'Cadastrou na landing page — entre em contato',
   tm:'Agora',
   fn:()=>go('oportunidades')},

  {bg:'var(--blu-l)', ttl:'Nova oportunidade — Mercearia do Zé Novo',
   sb:'Cadastrou na landing page — Contagem/MG, loja 108 a 3,2 km',
   tm:'25 min',
   fn:()=>go('oportunidades')},

  {bg:'var(--blu-l)', ttl:'Nova oportunidade — Empório Gourmet BH',
   sb:'Cadastrou na landing page — loja 101 a 0,6 km',
   tm:'1h',
   fn:()=>go('oportunidades')},

  {bg:'var(--grn-l)', ttl:'Pedido MM-2850 confirmado',
   sb:'Atacado Betim Sul — volume recorde do mês',
   tm:'2h',
   fn:()=>openOrdDtl('MM-2850')},

  {bg:'var(--grn-l)', ttl:'Pedido MM-2847 confirmado',
   sb:'Supermercado Central — R$ 4.820',
   tm:'3h',
   fn:()=>openOrdDtl('MM-2847')},

  {bg:'var(--red-l)', ttl:'6 clientes inativos com mais de 20 dias',
   sb:'Requerem contato imediato — potencial de R$ 11,8k',
   tm:'4h',
   fn:()=>go('inativos')},

  {bg:'var(--grn-l)', ttl:'Meta de abril superada — 108%',
   sb:'Bônus de comissão desbloqueado',
   tm:'Hoje',
   fn:()=>go('metas')},

  {bg:'var(--blu-l)', ttl:'Nova cotação importada via IA',
   sb:'Supermercado Pampulha — 18 SKUs reconhecidos',
   tm:'Hoje',
   fn:()=>go('pedidos')},
];
