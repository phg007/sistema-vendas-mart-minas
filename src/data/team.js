// ════════════════════════════════════════════════════════════
// EQUIPE DE VENDEDORES — usado pelo supervisor/gerencial
// para definir meta mensal e meta de campanha por vendedor.
// Em produção virá do Supabase (tabela users filtrada por supervisor).
// ════════════════════════════════════════════════════════════

const TEAM = [
  {nm:'Gustavo Costa',       cod:'VN-0142', loja:'251'}, // usuário logado
  {nm:'Marina Ferreira',     cod:'VN-0087', loja:'201'},
  {nm:'Rodrigo Teixeira',    cod:'VN-0109', loja:'235'},
  {nm:'Juliana Mendes',      cod:'VN-0118', loja:'260'},
  {nm:'Pedro Henrique Sá',   cod:'VN-0125', loja:'261'},
  {nm:'Camila Rezende',      cod:'VN-0133', loja:'272'},
  {nm:'Lucas Oliveira',      cod:'VN-0156', loja:'284'},
  {nm:'Bianca Moreira',      cod:'VN-0163', loja:'295'},
  {nm:'Thiago Rocha',        cod:'VN-0171', loja:'308'},
  {nm:'Rafaela Costa',       cod:'VN-0188', loja:'201'},
  {nm:'André Martins',       cod:'VN-0194', loja:'251'},
  {nm:'Letícia Barbosa',     cod:'VN-0203', loja:'315'},
];

// Meta mensal por vendedor — chave: 'YYYY-MM'
// Valores pré-populados para abril/2026 (mês corrente) como demonstração.
let TEAM_METAS = {
  'VN-0142': {'2026-04': 850000},
  'VN-0087': {'2026-04': 720000},
  'VN-0109': {'2026-04': 680000},
  'VN-0118': {'2026-04': 640000},
  'VN-0125': {'2026-04': 590000},
  'VN-0133': {'2026-04': 560000},
  'VN-0156': {'2026-04': 520000},
  'VN-0163': {'2026-04': 480000},
  'VN-0171': {'2026-04': 460000},
  'VN-0188': {'2026-04': 710000},
  'VN-0194': {'2026-04': 630000},
  'VN-0203': {'2026-04': 440000},
};

// Campanhas ativas com meta por vendedor
// CAMP_METAS_TEAM[campKey][codigoVendedor] = valor R$
const CAMPANHAS = [
  {k:'topLinhas', nm:'Top Linhas',         sub:'Meta por linha — 5 linhas (R$)',  def:20000},
  {k:'baly',      nm:'Energético Baly',    sub:'Meta de faturamento do mês (R$)', def:3000},
];

let CAMP_METAS_TEAM = {
  topLinhas: {
    'VN-0142':20000,'VN-0087':18000,'VN-0109':18000,'VN-0118':16000,
    'VN-0125':16000,'VN-0133':14000,'VN-0156':14000,'VN-0163':12000,
    'VN-0171':12000,'VN-0188':18000,'VN-0194':16000,'VN-0203':12000,
  },
  baly: {
    'VN-0142':3000,'VN-0087':4000,'VN-0109':3500,'VN-0118':3200,
    'VN-0125':2800,'VN-0133':2500,'VN-0156':2200,'VN-0163':1800,
    'VN-0171':1500,'VN-0188':3000,'VN-0194':2500,'VN-0203':1400,
  },
};

// ════ SUPERVISORES ════
// Quem define a meta do supervisor é o gerencial. O supervisor só visualiza.
const SUPERVISORS = [
  {nm:'Mauro',     cod:'SP-001', regional:'Regional 1'},
  {nm:'Patrick',   cod:'SP-002', regional:'Regional 2'},
  {nm:'Paulo',     cod:'SP-003', regional:'Regional 3'},
  {nm:'Aquiles',   cod:'SP-004', regional:'Regional 4'},
  {nm:'Thiago',    cod:'SP-005', regional:'Regional 5'},
  {nm:'Varton',    cod:'SP-006', regional:'Regional 6'},
  {nm:'Junior',    cod:'SP-007', regional:'Regional 7'},
  {nm:'Alexandre', cod:'SP-008', regional:'Regional 8'},
];

// Meta mensal por supervisor — SUP_METAS[supCod][YYYY-MM]
let SUP_METAS = {
  'SP-001': {'2026-04': 7300000},
  'SP-002': {'2026-04': 6800000},
  'SP-003': {'2026-04': 6500000},
  'SP-004': {'2026-04': 5900000},
  'SP-005': {'2026-04': 5500000},
  'SP-006': {'2026-04': 5200000},
  'SP-007': {'2026-04': 4900000},
  'SP-008': {'2026-04': 4600000},
};

// Meta de campanha por supervisor — SUP_CAMP_METAS[campKey][supCod]
let SUP_CAMP_METAS = {
  topLinhas: {
    'SP-001':186000, 'SP-002':172000, 'SP-003':165000, 'SP-004':150000,
    'SP-005':140000, 'SP-006':130000, 'SP-007':120000, 'SP-008':110000,
  },
  baly: {
    'SP-001':31400, 'SP-002':29000, 'SP-003':27500, 'SP-004':25000,
    'SP-005':23000, 'SP-006':21000, 'SP-007':19000, 'SP-008':17000,
  },
};

// Meta do departamento (gerencial) — deve ser <= soma das metas dos supervisores
let DEPT_META_MENSAL = {'2026-04': 46500000};
let DEPT_CAMP_META   = {topLinhas: 1170000, baly: 190000};
