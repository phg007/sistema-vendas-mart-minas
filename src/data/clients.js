// ════════════════════════════════════════════════════════════
// CARTEIRA DE CLIENTES — Mart Minas Atacado e Varejo
// Região: Belo Horizonte, Grande BH e interior de MG
// Campos:
//   id       — identificador interno
//   nm       — razão social / nome fantasia
//   doc      — CNPJ
//   cv       — curva ABC (A | B | C)
//   ld       — dias desde o último pedido
//   tk       — ticket médio (R$)
//   tot      — total de pedidos no histórico
//   seg      — segmento de atuação
//   tip      — insight/recomendação (usado pela IA)
//   inativo  — flag de inatividade (>=15 dias)
//   cred     — limite de crédito aprovado (R$)
//   addr     — endereço completo
//   tel      — telefone comercial
//   obs      — observação livre do vendedor
//   cid_mun  — cidade/UF
//   pay_def  — condição de pagamento preferida
// ════════════════════════════════════════════════════════════

let CLIENTS = [
  // ───────── CURVA A — Supermercados e Atacados ─────────
  {id:1, nm:'Supermercado Central Ltda.', doc:'12.345.678/0001-90', cv:'A', ld:2,  tk:4800, tot:48, seg:'Supermercado',
   tip:'Alta demanda de limpeza. Combo detergente e desinfetante tem ótima aceitação.',
   inativo:false, cred:15000, addr:'Av. Afonso Pena, 1234 — Centro, BH', tel:'(31) 3333-4444', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'28d'},

  {id:2, nm:'Mercado Bom Preço', doc:'98.765.432/0001-11', cv:'A', ld:32, tk:3200, tot:31, seg:'Supermercado',
   tip:'32 dias sem pedido. Risco elevado de perda. Contato urgente.',
   inativo:true, cred:10000, addr:'Rua da Bahia, 567 — Lourdes, BH', tel:'(31) 3222-5555', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'28d'},

  {id:3, nm:'Distribuidora Noronha', doc:'55.432.100/0001-77', cv:'B', ld:7, tk:2100, tot:22, seg:'Distribuição',
   tip:'Potencial de upsell na categoria higiene pessoal.',
   inativo:false, cred:8000, addr:'BR-040, km 12 — Contagem, MG', tel:'(31) 3444-6666', obs:'',
   cid_mun:'Contagem/MG', pay_def:'14d'},

  {id:4, nm:'Atacadão do Povo', doc:'33.211.000/0001-44', cv:'A', ld:5, tk:6400, tot:64, seg:'Atacado',
   tip:'Maior cliente da carteira. Garantir disponibilidade de arroz e óleo.',
   inativo:false, cred:25000, addr:'Av. Cristiano Machado, 890 — Nordeste, BH', tel:'(31) 3555-7777', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'3060'},

  {id:5, nm:'Mercearia São João', doc:'11.223.344/0001-55', cv:'C', ld:14, tk:780, tot:9, seg:'Mercearia',
   tip:'Ticket baixo. Kit combo higiene e limpeza pode dobrar o pedido.',
   inativo:false, cred:2000, addr:'Rua Itambé, 23 — Santa Efigênia, BH', tel:'(31) 3111-2222', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'7d'},

  {id:6, nm:'Empório Gourmet BH', doc:'77.889.900/0001-22', cv:'B', ld:9, tk:1900, tot:18, seg:'Varejo Premium',
   tip:'Perfil gourmet. Introduzir linha de cafés especiais.',
   inativo:false, cred:6000, addr:'Rua Sergipe, 1100 — Savassi, BH', tel:'(31) 3666-8888', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'14d'},

  {id:7, nm:'Padaria Pão e Arte', doc:'44.556.677/0001-33', cv:'B', ld:21, tk:1400, tot:14, seg:'Padaria',
   tip:'21 dias sem pedido. Oferta de açúcar e farinha para reativação.',
   inativo:true, cred:4000, addr:'Rua Grão Mogol, 45 — Buritis, BH', tel:'(31) 3777-9999', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'7d'},

  {id:8, nm:'Minimercado Família', doc:'66.778.899/0001-44', cv:'C', ld:6, tk:650, tot:12, seg:'Mercearia',
   tip:'Cliente fiel com ticket baixo. Apresentar kits econômicos de limpeza.',
   inativo:false, cred:1500, addr:'Av. Vilarinho, 322 — Venda Nova, BH', tel:'(31) 3888-1111', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'av2'},

  {id:9, nm:'Supermercado Bairro Novo', doc:'22.334.455/0001-66', cv:'A', ld:3, tk:5200, tot:39, seg:'Supermercado',
   tip:'Crescimento consistente. Apresentar linha de higiene pessoal.',
   inativo:false, cred:18000, addr:'Av. Pedro II, 550 — Santa Amélia, BH', tel:'(31) 3999-2222', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'28d'},

  {id:10, nm:'Restaurante Sabor Minas', doc:'99.112.233/0001-77', cv:'C', ld:11, tk:920, tot:8, seg:'Restaurante',
   tip:'Pedidos sazonais. Movimento maior no final do mês.',
   inativo:false, cred:3000, addr:'Rua Guajajaras, 200 — Centro, BH', tel:'(31) 3000-3333', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'14d'},

  {id:11, nm:'Mercearia do Zé', doc:'77.665.554/0001-88', cv:'C', ld:25, tk:520, tot:6, seg:'Mercearia',
   tip:'25 dias sem comprar. Oferecer condição especial de pagamento.',
   inativo:true, cred:1200, addr:'Rua Espírito Santo, 88 — Floresta, BH', tel:'(31) 3123-4567', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'av2'},

  {id:12, nm:'Bar e Lanchonete Mineiro', doc:'33.445.566/0001-99', cv:'C', ld:18, tk:680, tot:5, seg:'Bar',
   tip:'18 dias sem pedido. Potencial em bebidas e snacks.',
   inativo:false, cred:1000, addr:'Av. Amazonas, 234 — Centro, BH', tel:'(31) 3234-5678', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'7d'},

  // ───────── NOVOS CLIENTES — Expansão da carteira ─────────
  {id:13, nm:'Supermercado Pampulha Verde', doc:'15.678.901/0001-12', cv:'A', ld:4, tk:5800, tot:42, seg:'Supermercado',
   tip:'Cliente com ótima previsibilidade. Focar em campanhas de ponta de gôndola.',
   inativo:false, cred:20000, addr:'Av. Antônio Abrahão Caram, 1200 — Pampulha, BH', tel:'(31) 3491-3300', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'28d'},

  {id:14, nm:'Atacado Betim Sul', doc:'28.901.234/0001-56', cv:'A', ld:1, tk:7200, tot:58, seg:'Atacado',
   tip:'Forte em linha de limpeza e bebidas. Explorar volumes de arroz em final de mês.',
   inativo:false, cred:30000, addr:'Rodovia Fernão Dias, km 478 — Betim, MG', tel:'(31) 3591-4422', obs:'',
   cid_mun:'Betim/MG', pay_def:'3060'},

  {id:15, nm:'Mercado Contagem Central', doc:'41.567.890/0001-34', cv:'B', ld:8, tk:2400, tot:26, seg:'Supermercado',
   tip:'Margem consistente em higiene. Testar combo shampoo + condicionador.',
   inativo:false, cred:9000, addr:'Av. João César de Oliveira, 500 — Eldorado, Contagem', tel:'(31) 3351-2020', obs:'',
   cid_mun:'Contagem/MG', pay_def:'14d'},

  {id:16, nm:'Mercadinho do Bairro', doc:'52.678.901/0001-45', cv:'C', ld:12, tk:620, tot:10, seg:'Mercearia',
   tip:'Cliente novo, em consolidação. Prazo 7 dias abre oportunidade.',
   inativo:false, cred:1500, addr:'Rua Padre Eustáquio, 2150 — Padre Eustáquio, BH', tel:'(31) 3442-1190', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'7d'},

  {id:17, nm:'Hortifruti Bom Jardim', doc:'63.789.012/0001-56', cv:'B', ld:16, tk:1100, tot:15, seg:'Hortifruti',
   tip:'16 dias sem compra. Demanda alta de descartáveis e limpeza.',
   inativo:true, cred:3500, addr:'Rua Aarão Reis, 456 — Centro, BH', tel:'(31) 3224-7788', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'14d'},

  {id:18, nm:'Restaurante Fogão de Lenha', doc:'74.890.123/0001-67', cv:'B', ld:6, tk:1850, tot:20, seg:'Restaurante',
   tip:'Consumo forte de óleo, arroz e feijão. Oferecer cotação mensal fechada.',
   inativo:false, cred:5000, addr:'Av. do Contorno, 9900 — Prado, BH', tel:'(31) 3335-6677', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'14d'},

  {id:19, nm:'Padaria Vila Rica', doc:'85.901.234/0001-78', cv:'C', ld:9, tk:890, tot:11, seg:'Padaria',
   tip:'Oportunidade em linha matinal — Nescau, leite condensado, achocolatados.',
   inativo:false, cred:2500, addr:'Rua Juramento, 88 — Saudade, BH', tel:'(31) 3446-8899', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'7d'},

  {id:20, nm:'Supermercado Sete Lagoas', doc:'96.012.345/0001-89', cv:'A', ld:10, tk:4200, tot:28, seg:'Supermercado',
   tip:'Cliente importante do interior. Frete cheio compensa pedidos maiores.',
   inativo:false, cred:14000, addr:'Av. Prefeito Alberto Moura, 760 — Centro, Sete Lagoas', tel:'(31) 3773-5500', obs:'',
   cid_mun:'Sete Lagoas/MG', pay_def:'28d'},

  {id:21, nm:'Distribuidora Divinópolis', doc:'17.123.456/0001-90', cv:'B', ld:13, tk:2750, tot:19, seg:'Distribuição',
   tip:'Interior. Logística quinzenal. Potencial em bebidas para revenda.',
   inativo:false, cred:8500, addr:'Rua Goiás, 1200 — Centro, Divinópolis', tel:'(37) 3221-9090', obs:'',
   cid_mun:'Divinópolis/MG', pay_def:'14d'},

  {id:22, nm:'Hotel Pousada do Lago', doc:'28.234.567/0001-01', cv:'C', ld:22, tk:1050, tot:7, seg:'Hotelaria',
   tip:'22 dias sem pedido — sazonal. Reativar com kit amenities e linha café.',
   inativo:true, cred:3000, addr:'Rodovia MG-424, km 8 — Lagoa Santa', tel:'(31) 3681-4477', obs:'',
   cid_mun:'Lagoa Santa/MG', pay_def:'14d'},

  {id:23, nm:'Lanchonete Praça Central', doc:'39.345.678/0001-12', cv:'C', ld:4, tk:540, tot:9, seg:'Lanchonete',
   tip:'Compra semanal. Testar promoção cruzada refrigerante + biscoito.',
   inativo:false, cred:900, addr:'Rua da Bahia, 888 — Centro, BH', tel:'(31) 3225-3344', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'av2'},

  {id:24, nm:'Supermercado Estrela Dalva', doc:'40.456.789/0001-23', cv:'A', ld:6, tk:5100, tot:35, seg:'Supermercado',
   tip:'Cliente estável. Crescimento possível com exclusividade de cafés especiais.',
   inativo:false, cred:17000, addr:'Av. Raja Gabaglia, 2000 — Estoril, BH', tel:'(31) 3297-6060', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'28d'},

  {id:25, nm:'Conveniência Posto Shell Norte', doc:'51.567.890/0001-34', cv:'B', ld:5, tk:1320, tot:24, seg:'Conveniência',
   tip:'Giro rápido de bebidas e snacks. Negociação de volume para cerveja mensal.',
   inativo:false, cred:4500, addr:'Av. Cristiano Machado, 5500 — Cidade Nova, BH', tel:'(31) 3484-2211', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'14d'},

  {id:26, nm:'Mercearia Vila Oeste', doc:'62.678.901/0001-45', cv:'C', ld:28, tk:480, tot:7, seg:'Mercearia',
   tip:'28 dias sem pedido. Histórico de inadimplência — oferecer apenas à vista.',
   inativo:true, cred:800, addr:'Rua Conselheiro Lafaiete, 300 — Carlos Prates, BH', tel:'(31) 3446-1122', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'av2'},

  {id:27, nm:'Pizzaria Bella Napoli', doc:'73.789.012/0001-56', cv:'C', ld:7, tk:760, tot:14, seg:'Restaurante',
   tip:'Demanda constante de farinha, molho e óleo. Cotação fechada mensal.',
   inativo:false, cred:2200, addr:'Rua Tomé de Souza, 650 — Funcionários, BH', tel:'(31) 3227-9900', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'14d'},

  {id:28, nm:'Supermercado Juiz de Fora Plus', doc:'84.890.123/0001-67', cv:'A', ld:15, tk:4700, tot:26, seg:'Supermercado',
   tip:'15 dias sem pedido. Cliente importante fora de BH — garantir frete consolidado.',
   inativo:true, cred:16000, addr:'Av. Rio Branco, 3500 — Centro, Juiz de Fora', tel:'(32) 3215-8877', obs:'',
   cid_mun:'Juiz de Fora/MG', pay_def:'28d'},

  {id:29, nm:'Padaria Ponto do Pão', doc:'95.901.234/0001-78', cv:'B', ld:8, tk:1280, tot:17, seg:'Padaria',
   tip:'Crescimento em linha matinal. Oferecer cotação de achocolatados e biscoitos.',
   inativo:false, cred:3800, addr:'Rua Luiz Augusto, 77 — Santa Tereza, BH', tel:'(31) 3461-5566', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'14d'},

  {id:30, nm:'Petshop Amigo Fiel', doc:'16.012.345/0001-89', cv:'C', ld:11, tk:720, tot:6, seg:'Petshop',
   tip:'Entrou recentemente. Apresentar linha de rações com prazo 14 dias.',
   inativo:false, cred:2000, addr:'Av. Barbacena, 1100 — Barro Preto, BH', tel:'(31) 3291-7733', obs:'',
   cid_mun:'Belo Horizonte/MG', pay_def:'14d'},
];
