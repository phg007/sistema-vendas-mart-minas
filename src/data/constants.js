// ════════════════════════════════════════════════════════════
// CONSTANTES DE DOMÍNIO
// Rótulos e classes usados para renderizar status e pagamento
// ════════════════════════════════════════════════════════════

const SLBL = {
  pen: 'Pendente',
  con: 'Confirmado',
  pro: 'Em preparo',
  del: 'Faturado',
  can: 'Cancelado',
};

const SCLS = {
  pen: 'b-pen',
  con: 'b-con',
  pro: 'b-pro',
  del: 'b-del',
  can: 'b-can',
};

const PAYLBL = {
  av:    'À vista',
  '7d':  '7 dias',
  '14d': '14 dias',
  '21d': '21 dias',
};

const PAYFORMLBL = {
  dinheiro: 'Dinheiro',
  digital:  'Carteira Digital',
  credito:  'Cartão de Crédito',
};

// Categorias principais do mix Mart Minas
const CATEGORIAS = [
  'Alimentos', 'Limpeza', 'Higiene', 'Bebidas',
  'Padaria', 'Bazar', 'Hortifruti', 'Pet',
];

// ════ CONTROLE DE ACESSO ════
// Três perfis: vendedor (uso básico), supervisor (metas de equipe),
// gerente (acesso total: campanhas, preços). `can(acao)` é o ponto
// único de checagem — novos gates devem consultar esta tabela.
const ROLES = {
  vendedor:   'Vendedor',
  supervisor: 'Supervisor',
  gerente:    'Gerente',
};

const PERMISSIONS = {
  set_meta:             ['supervisor','gerente'],  // Definir meta mensal dos vendedores (equipe)
  edit_campaign:        ['supervisor','gerente'],  // Editar metas de campanhas ativas
  create_campaign:      ['gerente'],               // Criar nova campanha
  edit_price:           ['gerente'],               // Ajustar preço / multiplicador de loja
  set_supervisor_meta:  ['gerente'],               // Definir meta dos supervisores e do departamento
};

// Lojas de faturamento — código + descrição + multiplicador de preço regional
// m = fator aplicado ao preço-base do catálogo (1.00 = preço padrão)
const LOJAS = [
  {n:'201', nm:'Divinopolis I',    m:0.98},
  {n:'235', nm:'David Sarnoff',    m:1.02},
  {n:'251', nm:'Serrano',          m:1.00},
  {n:'260', nm:'Montes Claros II', m:1.06},
  {n:'261', nm:'Vespasiano',       m:1.03},
  {n:'272', nm:'Contagem Centro',  m:0.99},
  {n:'284', nm:'Betim Industrial', m:1.01},
  {n:'295', nm:'Barreiro',         m:1.04},
  {n:'308', nm:'Venda Nova',       m:1.02},
  {n:'315', nm:'Sete Lagoas',      m:1.05},
];
