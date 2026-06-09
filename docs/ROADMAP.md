# Roadmap — Mart Minas Força de Vendas

## Fase 1 — Dados reais (Supabase)
Prioridade máxima. O sistema já funciona visualmente e os dados simulados já estão
organizados por entidade em `src/data/` (um arquivo por tabela futura).
O próximo passo é conectar cada arquivo ao Supabase.

- [ ] Criar projeto no Supabase e configurar tabelas (ver README.md)
- [ ] `src/data/products.js`    → `loadProducts()` async
- [ ] `src/data/clients.js`     → `loadClients()` async
- [ ] `src/data/orders.js`      → `loadOrders()` + `saveOrder()`
- [ ] `src/data/receivables.js` → `loadReceivables()` + `quitarRecv()`
- [ ] `src/data/agenda.js`      → `loadAgenda()` + `saveAnotacao()`
- [ ] `src/data/routes.js`      → `loadRota()` + `checkIn()`
- [ ] Persistir observações de inativos (`inatObs`) no banco
- [ ] Autenticação de vendedor com Supabase Auth (email/senha)

## Fase 2 — Multi-vendedor
- [ ] Tabela `vendedores` com perfil e metas individuais
- [ ] Filtrar pedidos e clientes por `vendedor_id`
- [ ] Painel de gestão (gerente vê todos os vendedores)
- [ ] Notificações em tempo real via Supabase Realtime

## Fase 3 — Integração TOTVS Protheus
- [ ] Mapear endpoints disponíveis na API REST do Protheus
- [ ] Sincronização de produtos e estoque via webhook ou polling
- [ ] Envio de pedido confirmado para o Protheus via API
- [ ] Importação de clientes cadastrados no Protheus

## Fase 4 — Mobile
- [ ] Tornar responsivo para tablet (vendedor em campo)
- [ ] PWA com ícone e funcionamento offline básico
- [ ] Cache de dados recentes para uso sem internet

## Fase 5 — Relatórios e BI
- [ ] Exportar pedidos para Excel
- [ ] Dashboard de gestão com visão consolidada por loja
- [ ] Integração com Power BI via API (dados já tratados)

---

## Bugs conhecidos / melhorias pendentes

| # | Descrição | Módulo | Prioridade |
|---|---|---|---|
| 1 | Dados simulados — sem persistência entre sessões | src/data/ | Alta |
| 2 | IA import: arquivos Excel não são lidos (apenas texto extraído) | ia_import.js | Média |
| 3 | Busca global não indexa produtos da IA | utils.js | Baixa |
| 4 | Agenda "próximos dias" ainda usa dados fixos | agenda.js | Média |
| 5 | Análise gerencial re-processa toda vez que troca de aba | analise.js | Baixa |
| 6 | Top produtos no dashboard ainda é lista hardcoded — calcular a partir de ORDERS | dashboard.js | Baixa |
