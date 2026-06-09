// ════════════════════════════════════════════════════════════
// CATÁLOGO DE PRODUTOS — Mart Minas Atacado e Varejo
// Campos:
//   sku   — código interno
//   nm    — nome comercial
//   pr    — preço atacado (R$)
//   un    — unidade de venda (un, pct, cx, fd, kg)
//   cat   — categoria principal
//   stk   — estoque atual no CD
//   min   — estoque mínimo (ponto de reposição)
//   giro  — média de saída mensal (unidades)
//   marg  — margem bruta estimada (%)
//   forn  — fornecedor principal
// ════════════════════════════════════════════════════════════

const PRODS = [
  // ───────── ALIMENTOS ─────────
  {sku:'ARR-TIO-5KG', nm:'Arroz Tio João 5kg',          pr:24.90, un:'pct', cat:'Alimentos', stk:340, min:100, giro:220, marg:18, forn:'Camil'},
  {sku:'ARR-CAM-5KG', nm:'Arroz Camil 5kg',             pr:26.90, un:'pct', cat:'Alimentos', stk:120, min:80,  giro:100, marg:19, forn:'Camil'},
  {sku:'ARR-PRA-5KG', nm:'Arroz Prato Fino 5kg',        pr:22.50, un:'pct', cat:'Alimentos', stk:410, min:100, giro:180, marg:16, forn:'Josapar'},
  {sku:'FEI-CHI-1KG', nm:'Feijão Carioca Kicaldo 1kg',  pr:7.80,  un:'pct', cat:'Alimentos', stk:280, min:80,  giro:160, marg:22, forn:'Kicaldo'},
  {sku:'FEI-PRE-1KG', nm:'Feijão Preto Broto Legal 1kg',pr:8.40,  un:'pct', cat:'Alimentos', stk:140, min:60,  giro:95,  marg:21, forn:'Broto Legal'},
  {sku:'OLE-SOY-900', nm:'Óleo Soya 900ml',             pr:7.49,  un:'un',  cat:'Alimentos', stk:310, min:80,  giro:170, marg:14, forn:'Bunge'},
  {sku:'OLE-LIZ-900', nm:'Óleo Liza 900ml',             pr:7.89,  un:'un',  cat:'Alimentos', stk:180, min:70,  giro:120, marg:15, forn:'Cargill'},
  {sku:'ACU-UNI-5KG', nm:'Açúcar União 5kg',            pr:21.90, un:'pct', cat:'Alimentos', stk:260, min:70,  giro:140, marg:17, forn:'União'},
  {sku:'ACU-CRI-5KG', nm:'Açúcar Cristal Alto Alegre 5kg',pr:19.50,un:'pct',cat:'Alimentos', stk:195, min:70,  giro:100, marg:16, forn:'Alto Alegre'},
  {sku:'CAF-PIL-500', nm:'Café Pilão Tradicional 500g', pr:19.90, un:'pct', cat:'Alimentos', stk:195, min:60,  giro:130, marg:24, forn:'Pilão'},
  {sku:'CAF-MEL-500', nm:'Café Melitta Tradicional 500g',pr:17.90,un:'pct', cat:'Alimentos', stk:85,  min:40,  giro:70,  marg:22, forn:'Melitta'},
  {sku:'CAF-3CO-500', nm:'Café 3 Corações 500g',        pr:16.50, un:'pct', cat:'Alimentos', stk:220, min:60,  giro:110, marg:23, forn:'3 Corações'},
  {sku:'MAL-LAV-1KG', nm:'Macarrão Lavínia 1kg',        pr:4.99,  un:'pct', cat:'Alimentos', stk:380, min:80,  giro:190, marg:20, forn:'Selmi'},
  {sku:'MAL-REN-500', nm:'Macarrão Renata Espaguete 500g',pr:3.49,un:'pct', cat:'Alimentos', stk:520, min:120, giro:260, marg:21, forn:'Renata'},
  {sku:'FAR-DON-1KG', nm:'Farinha Dona Benta 1kg',      pr:5.90,  un:'pct', cat:'Alimentos', stk:240, min:70,  giro:115, marg:18, forn:'M. Dias Branco'},
  {sku:'SAL-CIS-1KG', nm:'Sal Cisne 1kg',               pr:2.20,  un:'pct', cat:'Alimentos', stk:450, min:120, giro:210, marg:15, forn:'Cisne'},
  {sku:'MOL-POM-340', nm:'Molho de Tomate Pomarola 340g',pr:3.89, un:'un',  cat:'Alimentos', stk:380, min:100, giro:180, marg:23, forn:'Cica'},
  {sku:'LEI-ITA-1L',  nm:'Leite Integral Itambé 1L',    pr:5.49,  un:'un',  cat:'Alimentos', stk:620, min:150, giro:320, marg:12, forn:'Itambé'},
  {sku:'LEI-COM-1L',  nm:'Leite Condensado Moça 1L',    pr:12.90, un:'un',  cat:'Alimentos', stk:140, min:50,  giro:80,  marg:20, forn:'Nestlé'},

  // ───────── LIMPEZA ─────────
  {sku:'DET-YPE-500', nm:'Detergente Ypê 500ml',        pr:2.49,  un:'un',  cat:'Limpeza',  stk:12,  min:50,  giro:180, marg:28, forn:'Ypê'},
  {sku:'DET-LIX-500', nm:'Detergente Limpex 500ml',     pr:1.89,  un:'un',  cat:'Limpeza',  stk:220, min:50,  giro:150, marg:30, forn:'Limpex'},
  {sku:'AMA-COM-2L',  nm:'Amaciante Comfort 2L',        pr:12.50, un:'un',  cat:'Limpeza',  stk:15,  min:40,  giro:95,  marg:22, forn:'Unilever'},
  {sku:'AMA-INV-2L',  nm:'Amaciante Invicto 2L',        pr:9.90,  un:'un',  cat:'Limpeza',  stk:180, min:40,  giro:80,  marg:25, forn:'Invicto'},
  {sku:'SAB-OMO-1KG', nm:'Sabão em Pó OMO 1kg',         pr:18.90, un:'cx',  cat:'Limpeza',  stk:88,  min:30,  giro:75,  marg:19, forn:'Unilever'},
  {sku:'SAB-TIX-1KG', nm:'Sabão em Pó Tixan 1kg',       pr:14.90, un:'cx',  cat:'Limpeza',  stk:165, min:40,  giro:90,  marg:21, forn:'Ypê'},
  {sku:'DES-SOL-500', nm:'Desinfetante Pinho Sol 500ml',pr:6.90,  un:'un',  cat:'Limpeza',  stk:160, min:50,  giro:100, marg:26, forn:'Colgate'},
  {sku:'ALV-QBO-2L',  nm:'Água Sanitária Q-Boa 2L',     pr:6.50,  un:'un',  cat:'Limpeza',  stk:210, min:60,  giro:120, marg:24, forn:'Ypê'},
  {sku:'LIM-VEJ-500', nm:'Limpador Veja Multiuso 500ml',pr:6.90,  un:'un',  cat:'Limpeza',  stk:135, min:40,  giro:85,  marg:27, forn:'Reckitt'},
  {sku:'SAB-COC-BRR', nm:'Sabão em Barra Ypê 200g 5un', pr:9.90,  un:'pct', cat:'Limpeza',  stk:95,  min:30,  giro:65,  marg:23, forn:'Ypê'},
  {sku:'ESP-BOM-3UN', nm:'Esponja Bombril 3 unidades',  pr:3.90,  un:'pct', cat:'Limpeza',  stk:260, min:60,  giro:140, marg:32, forn:'Bombril'},

  // ───────── HIGIENE ─────────
  {sku:'PAP-NEV-12',  nm:'Papel Higiênico Neve 12un',   pr:16.90, un:'pct', cat:'Higiene',  stk:420, min:100, giro:200, marg:20, forn:'Kimberly'},
  {sku:'PAP-PER-16',  nm:'Papel Higiênico Personal 16un',pr:22.90,un:'pct', cat:'Higiene',  stk:380, min:100, giro:180, marg:22, forn:'Santher'},
  {sku:'SHA-SED-400', nm:'Shampoo Seda 400ml',          pr:11.90, un:'un',  cat:'Higiene',  stk:95,  min:30,  giro:60,  marg:28, forn:'Unilever'},
  {sku:'SHA-ELS-400', nm:'Shampoo Elseve 400ml',        pr:16.90, un:'un',  cat:'Higiene',  stk:140, min:40,  giro:75,  marg:30, forn:'L\'Oréal'},
  {sku:'CON-SED-200', nm:'Condicionador Seda 200ml',    pr:9.90,  un:'un',  cat:'Higiene',  stk:120, min:40,  giro:70,  marg:27, forn:'Unilever'},
  {sku:'SAB-LUX-90',  nm:'Sabonete Lux 90g',            pr:2.20,  un:'un',  cat:'Higiene',  stk:450, min:100, giro:250, marg:33, forn:'Unilever'},
  {sku:'SAB-DOV-90',  nm:'Sabonete Dove 90g',           pr:3.90,  un:'un',  cat:'Higiene',  stk:310, min:80,  giro:170, marg:34, forn:'Unilever'},
  {sku:'CRE-COL-90',  nm:'Creme Dental Colgate 90g',    pr:3.90,  un:'un',  cat:'Higiene',  stk:320, min:80,  giro:180, marg:29, forn:'Colgate'},
  {sku:'CRE-SOR-90',  nm:'Creme Dental Sorriso 90g',    pr:2.49,  un:'un',  cat:'Higiene',  stk:280, min:80,  giro:150, marg:26, forn:'Colgate'},
  {sku:'ALV-AXE-150', nm:'Desodorante Axe Aerosol 150ml',pr:13.90,un:'un',  cat:'Higiene',  stk:55,  min:20,  giro:40,  marg:31, forn:'Unilever'},
  {sku:'ALV-REX-150', nm:'Desodorante Rexona Aerosol 150ml',pr:12.50,un:'un',cat:'Higiene', stk:130, min:40,  giro:85,  marg:30, forn:'Unilever'},
  {sku:'ABS-SMP-8UN', nm:'Absorvente Sempre Livre 8un', pr:5.90,  un:'pct', cat:'Higiene',  stk:210, min:60,  giro:130, marg:28, forn:'J&J'},

  // ───────── BEBIDAS ─────────
  {sku:'REF-COC-2L',  nm:'Coca-Cola 2L',                pr:8.90,  un:'un',  cat:'Bebidas',  stk:480, min:120, giro:280, marg:18, forn:'Coca-Cola FEMSA'},
  {sku:'REF-GUR-2L',  nm:'Guaraná Antarctica 2L',       pr:7.49,  un:'un',  cat:'Bebidas',  stk:320, min:100, giro:200, marg:20, forn:'AMBEV'},
  {sku:'REF-FAN-2L',  nm:'Fanta Laranja 2L',            pr:7.90,  un:'un',  cat:'Bebidas',  stk:240, min:80,  giro:140, marg:19, forn:'Coca-Cola FEMSA'},
  {sku:'SUC-DEV-1L',  nm:'Suco Del Valle Uva 1L',       pr:6.90,  un:'un',  cat:'Bebidas',  stk:180, min:60,  giro:110, marg:22, forn:'Coca-Cola FEMSA'},
  {sku:'AGU-MIN-500', nm:'Água Mineral Ouro Fino 500ml 12un',pr:12.90,un:'fd',cat:'Bebidas', stk:260, min:70, giro:150, marg:25, forn:'Ouro Fino'},
  {sku:'CER-BRA-350', nm:'Cerveja Brahma Lata 350ml 12un',pr:46.90,un:'fd', cat:'Bebidas',  stk:140, min:40,  giro:90,  marg:12, forn:'AMBEV'},
  {sku:'CER-SKO-350', nm:'Cerveja Skol Lata 350ml 12un',pr:44.90, un:'fd',  cat:'Bebidas',  stk:160, min:40,  giro:85,  marg:12, forn:'AMBEV'},
  {sku:'ENE-BAL-269', nm:'Energético Baly 269ml',       pr:4.50,  un:'un',  cat:'Bebidas',  stk:280, min:80,  giro:160, marg:28, forn:'Baly'},
  {sku:'ENE-BAL-2L',  nm:'Energético Baly 2L',          pr:14.90, un:'un',  cat:'Bebidas',  stk:140, min:40,  giro:85,  marg:26, forn:'Baly'},
  {sku:'ENE-BAL-473', nm:'Energético Baly Melancia 473ml',pr:6.90,un:'un',  cat:'Bebidas',  stk:180, min:50,  giro:110, marg:27, forn:'Baly'},

  // ───────── PADARIA / MATINAIS ─────────
  {sku:'BIS-MAR-400', nm:'Biscoito Maria Marilan 400g', pr:4.90,  un:'pct', cat:'Padaria',  stk:320, min:80,  giro:170, marg:25, forn:'Marilan'},
  {sku:'BIS-CRC-400', nm:'Biscoito Cream Cracker Vitarella 400g',pr:5.49,un:'pct',cat:'Padaria',stk:280, min:80, giro:150, marg:24, forn:'Vitarella'},
  {sku:'BOL-ANA-250', nm:'Bolo Ana Maria Baunilha 250g',pr:6.90,  un:'un',  cat:'Padaria',  stk:140, min:50,  giro:95,  marg:28, forn:'M. Dias Branco'},
  {sku:'ACH-NES-400', nm:'Achocolatado Nescau 400g',    pr:11.90, un:'pct', cat:'Padaria',  stk:210, min:60,  giro:120, marg:23, forn:'Nestlé'},

  // ───────── BAZAR / DESCARTÁVEIS ─────────
  {sku:'COP-DES-180', nm:'Copo Descartável 180ml 100un',pr:6.90,  un:'pct', cat:'Bazar',    stk:180, min:60,  giro:90,  marg:35, forn:'Copobras'},
  {sku:'FIL-PVC-30M', nm:'Filme PVC Rolopac 30m',       pr:4.90,  un:'un',  cat:'Bazar',    stk:140, min:50,  giro:75,  marg:38, forn:'Rolopac'},
  {sku:'SAC-LIX-100', nm:'Saco de Lixo 100L Dover 10un',pr:8.90,  un:'pct', cat:'Bazar',    stk:220, min:70,  giro:110, marg:36, forn:'Dover'},

  // ───────── PET ─────────
  {sku:'RAC-PED-10K', nm:'Ração Pedigree Adulto 10kg',  pr:89.90, un:'pct', cat:'Pet',      stk:65,  min:20,  giro:35,  marg:16, forn:'Mars'},
  {sku:'RAC-WHI-10K', nm:'Ração Whiskas Gatos 10kg',    pr:104.90,un:'pct', cat:'Pet',      stk:42,  min:15,  giro:25,  marg:17, forn:'Mars'},

  // ───────── INFANTIS / CEREAIS / LEITES ─────────
  {sku:'NES-NES-360', nm:'Neston 3 Cereais Nestlé 360g',       pr:14.75, un:'pct', cat:'Alimentos', stk:237, min:50, giro:95,  marg:22, forn:'Nestlé'},
  {sku:'NES-NES-230', nm:'Neston Mingau Aveia Nestlé 230g',    pr:9.85,  un:'pct', cat:'Alimentos', stk:184, min:40, giro:80,  marg:21, forn:'Nestlé'},
  {sku:'LPO-ITA-400', nm:'Leite em Pó Itambé Integral 400g',   pr:24.50, un:'pct', cat:'Alimentos', stk:142, min:50, giro:95,  marg:18, forn:'Itambé'},
  {sku:'LPO-ITA-200', nm:'Leite em Pó Itambé Integral 200g',   pr:13.75, un:'pct', cat:'Alimentos', stk:298, min:60, giro:120, marg:19, forn:'Itambé'},
  {sku:'LPO-NES-400', nm:'Leite em Pó Ninho Nestlé 400g',      pr:31.40, un:'pct', cat:'Alimentos', stk:176, min:50, giro:85,  marg:18, forn:'Nestlé'},
  {sku:'SUS-DAN-400', nm:'Sustain Pro Danone 400g',            pr:52.90, un:'pct', cat:'Alimentos', stk:73,  min:20, giro:30,  marg:24, forn:'Danone'},
  {sku:'LIN-DAN-APT1',nm:'Aptamil 1 Fórmula Infantil 400g',    pr:76.50, un:'pct', cat:'Alimentos', stk:48,  min:20, giro:28,  marg:26, forn:'Danone'},
  {sku:'LIN-DAN-APT2',nm:'Aptamil 2 Fórmula Infantil 400g',    pr:71.80, un:'pct', cat:'Alimentos', stk:62,  min:20, giro:26,  marg:26, forn:'Danone'},
  {sku:'MUC-NES-400', nm:'Mucilon Milho Nestlé 400g',          pr:15.25, un:'pct', cat:'Alimentos', stk:208, min:50, giro:90,  marg:23, forn:'Nestlé'},

  // ───────── ACHOCOLATADOS ─────────
  {sku:'ACH-ALP-400', nm:'Achocolatado Alpino Nestlé 400g',    pr:16.40, un:'pct', cat:'Padaria',   stk:193, min:50, giro:80,  marg:24, forn:'Nestlé'},
  {sku:'ACH-LIN-300', nm:'Achocolatado Linea Zero Açúcar 300g',pr:14.85, un:'pct', cat:'Padaria',   stk:107, min:30, giro:55,  marg:25, forn:'Linea'},
  {sku:'ACH-3CO-400', nm:'Achocolatado 3 Corações 400g',       pr:11.20, un:'pct', cat:'Padaria',   stk:245, min:50, giro:100, marg:23, forn:'3 Corações'},
  {sku:'ACH-3CO-800', nm:'Achocolatado 3 Corações 800g',       pr:19.75, un:'pct', cat:'Padaria',   stk:138, min:40, giro:70,  marg:24, forn:'3 Corações'},

  // ───────── AMENDOIM / PIPOCA ─────────
  {sku:'AME-PAC-500', nm:'Amendoim Torrado Pachá 500g',        pr:12.90, un:'pct', cat:'Alimentos', stk:171, min:50, giro:85,  marg:28, forn:'Pachá'},
  {sku:'PIP-PAC-500', nm:'Milho de Pipoca Pachá 500g',         pr:6.25,  un:'pct', cat:'Alimentos', stk:289, min:60, giro:110, marg:26, forn:'Pachá'},
  {sku:'PIP-ANC-500', nm:'Milho de Pipoca Anchieta 500g',      pr:5.85,  un:'pct', cat:'Alimentos', stk:256, min:60, giro:100, marg:25, forn:'Anchieta'},
  {sku:'AME-ANC-500', nm:'Amendoim Torrado Anchieta 500g',     pr:11.40, un:'pct', cat:'Alimentos', stk:165, min:50, giro:80,  marg:27, forn:'Anchieta'},

  // ───────── MACARRÕES ─────────
  {sku:'MAI-SAM-85',  nm:'Macarrão Instantâneo Santa Amália 85g',pr:2.75,un:'un',  cat:'Alimentos', stk:412, min:100,giro:220, marg:22, forn:'Santa Amália'},
  {sku:'MAL-SAM-500', nm:'Macarrão Santa Amália Espaguete 500g',pr:4.50,un:'pct', cat:'Alimentos', stk:347, min:80, giro:170, marg:21, forn:'Santa Amália'},

  // ───────── ARROZ (linha Codil / Prato Fino) ─────────
  {sku:'ARR-COD-P5K', nm:'Arroz Codil Premium 5kg',            pr:30.50, un:'pct', cat:'Alimentos', stk:156, min:70, giro:120, marg:18, forn:'Codil'},
  {sku:'ARR-COD-P2K', nm:'Arroz Codil Premium 2kg',            pr:15.80, un:'pct', cat:'Alimentos', stk:128, min:60, giro:90,  marg:19, forn:'Codil'},
  {sku:'ARR-SSO-5KG', nm:'Arroz Sempre Souto Codil 5kg',       pr:27.90, un:'pct', cat:'Alimentos', stk:214, min:80, giro:130, marg:17, forn:'Codil'},
  {sku:'ARR-SSO-1KG', nm:'Arroz Sempre Souto Codil 1kg',       pr:7.25,  un:'pct', cat:'Alimentos', stk:282, min:80, giro:150, marg:18, forn:'Codil'},
  {sku:'ARR-COD-PAR', nm:'Arroz Codil Parboilizado 5kg',       pr:27.40, un:'pct', cat:'Alimentos', stk:134, min:60, giro:95,  marg:17, forn:'Codil'},
  {sku:'ARR-PRA-2KG', nm:'Arroz Prato Fino Branco 2kg',        pr:11.75, un:'pct', cat:'Alimentos', stk:246, min:70, giro:120, marg:16, forn:'Josapar'},
  {sku:'ARR-CDP-5KG', nm:'Arroz Codil Plus 5kg',               pr:29.50, un:'pct', cat:'Alimentos', stk:142, min:60, giro:100, marg:18, forn:'Codil'},

  // ───────── AÇÚCAR ─────────
  {sku:'ACU-DEL-5KG', nm:'Açúcar Delta 5kg',                   pr:22.75, un:'pct', cat:'Alimentos', stk:189, min:70, giro:120, marg:16, forn:'Delta'},

  // ───────── CAFÉ / FILTROS ─────────
  {sku:'FIL-3CO-103', nm:'Filtro de Café 103 3 Corações 30un', pr:5.90,  un:'pct', cat:'Padaria',   stk:260, min:70, giro:140, marg:32, forn:'3 Corações'},
  {sku:'CAP-MEL-200', nm:'Cappuccino Chocolate Melitta 200g',  pr:15.80, un:'pct', cat:'Padaria',   stk:95,  min:30, giro:55,  marg:28, forn:'Melitta'},
];
