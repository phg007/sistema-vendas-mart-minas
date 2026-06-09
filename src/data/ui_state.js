// ════════════════════════════════════════════════════════════
// UI STATE — Estado efêmero da sessão (NÃO persiste no ERP)
//
// Estas variáveis mudam durante o uso (carrinho, cliente
// selecionado, filtros ativos) e não têm correspondência em
// nenhuma tabela. Ao migrar para Supabase, continuam aqui.
//
// Dados de domínio: ver src/data/*.js (arrays) + api.js (facade).
// ════════════════════════════════════════════════════════════

// Carrinho / Order Builder
let OI = [];            // itens do pedido em construção
let selCid = 1;         // cliente selecionado para o builder
let selLoja = '';       // código da loja de faturamento (define preço regional)
let disc = 0;           // desconto aplicado no builder (%)

// Filtros
let ordFilter = '';         // filtro da lista de pedidos (status)
let clF = { q: '', cv: '' };// filtro de clientes (busca + curva)
let inatF = '';             // filtro de inativos (urgente|atencao|normal|'')

// Chat IA e observações
let chatHist = [];
let inatObs = {};           // observações por id de cliente inativo
