// ════════════════════════════════════════════════════════════
// PERFIL DO VENDEDOR + HISTÓRICO DE FATURAMENTO
// ════════════════════════════════════════════════════════════

let PROFILE = {
  nm:     'Gustavo Costa',
  email:  'gustavo@gmail.com',
  tel:    '(31) 9 9199-8465',
  meta:   850000,     // meta mensal (R$)
  comm:   0.05,        // comissão base (%)
  region: 'BH / Grande BH / Interior MG',
  fat:    918430,     // faturamento do mês atual (R$)
  codigo: 'VN-0142',
  cargo:  'Analista de Carteira — Vendas Internas',
  admissao: '2022-03-15',
  supervisor: 'Mauro',
  role:   'vendedor', // vendedor | supervisor | gerente (ver constants.js)
  supId:  'SP-001',   // quando role='supervisor', identifica qual supervisor da lista SUPERVISORS
};

// Ranking de vendedores — campanha Baly do mês corrente
// O vendedor logado (Gustavo) é calculado dinamicamente em metas.js
const BALY_RANKING = [
  {nm:'Marina Ferreira',    cod:'VN-0087', fat:3840.00, cli:18},
  {nm:'Rodrigo Teixeira',   cod:'VN-0109', fat:3210.50, cli:14},
  {nm:'Juliana Mendes',     cod:'VN-0118', fat:2980.00, cli:13},
  {nm:'Pedro Henrique Sá',  cod:'VN-0125', fat:2415.75, cli:11},
  {nm:'Camila Rezende',     cod:'VN-0133', fat:1890.00, cli:9},
  {nm:'Lucas Oliveira',     cod:'VN-0156', fat:1420.00, cli:7},
  {nm:'Bianca Moreira',     cod:'VN-0163', fat:980.50,  cli:5},
  {nm:'Thiago Rocha',       cod:'VN-0171', fat:720.00,  cli:4},
];

// Histórico dos últimos 12 meses — faturamento em milhares de R$
const CHART = [
  {l:'Mai', v:612},
  {l:'Jun', v:598},
  {l:'Jul', v:645},
  {l:'Ago', v:702},
  {l:'Set', v:688},
  {l:'Out', v:735},
  {l:'Nov', v:790},
  {l:'Dez', v:912},  // pico de final de ano
  {l:'Jan', v:680},
  {l:'Fev', v:748},
  {l:'Mar', v:815},
  {l:'Abr', v:918},  // mês corrente
];
