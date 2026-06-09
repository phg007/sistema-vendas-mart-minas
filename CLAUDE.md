# CLAUDE.md — Instruções para o Claude Code

Este arquivo orienta o Claude Code sobre a estrutura e convenções deste projeto.

## O que é este projeto
Portal de Vendas para vendedores internos do Mart Minas Atacado e Varejo.
Desenvolvido por Gustavo dos Anjos Mendes Costa — Analista de Carteira.

## Stack atual
- HTML5 + CSS3 + JavaScript vanilla (sem framework)
- API Anthropic Claude (sonnet-4) para IA
- Dados simulados em arrays JS (sem banco ainda)

## Estrutura de pastas
```
src/data/       ← Banco de dados simulado (um arquivo por entidade)
src/js/         ← Módulos JS de UI (um por domínio de negócio)
src/css/        ← main.css (único arquivo de estilos)
src/components/ ← HTML de cada página e modais
docs/           ← Documentação técnica
scripts/        ← build.js para gerar o bundle de produção
```

A pasta `src/data/` concentra os arrays de dados separados por entidade:
`constants`, `products`, `clients`, `orders`, `receivables`, `routes`,
`agenda`, `profile`, `notifications`, `state`. A ordem de carregamento
está em `index.html` e `scripts/build.js` — `orders` depende de
`products` e `clients`; `receivables` depende de `orders`.

## Convenções obrigatórias

### JavaScript
- Funções de render: prefixo `r` — ex: `rDash()`, `rClients()`
- IDs no DOM: kebab-case — ex: `ob-client`, `d-kpis`
- Dados de domínio ficam em `src/data/` (CLIENTS, ORDERS, PRODS, PROFILE...)
- Estado de UI fica em `src/data/state.js` (OI, selCid, disc, filtros...)
- Não usar `document.write()`, `eval()` ou `innerHTML` com input não sanitizado
- Sempre checar `if(!el)return` antes de manipular elementos do DOM

### CSS
- Variáveis CSS definidas em `:root` em `main.css`
- Cores da marca: `--grn` (verde #1e6b32), `--red` (vermelho #c8102e)
- Não usar `!important` exceto para overrides de biblioteca externa
- Classes utilitárias seguem o padrão do projeto (não usar Tailwind)

### Commits
```
feat: adicionar integração Supabase em clientes.js
fix: corrigir validação de quantidade no order builder
refactor: extrair lógica de cotação para pedidos.js
docs: atualizar ROADMAP com bugs conhecidos
```

## Próxima tarefa prioritária
Conectar o módulo `clientes.js` ao Supabase para persistência real.
Ver `docs/ROADMAP.md` para lista completa de pendências.

## Chaves de ambiente necessárias
```
SUPABASE_URL
SUPABASE_ANON_KEY
ANTHROPIC_API_KEY
```
Criar `.env` na raiz (já está no `.gitignore`).

## Como rodar
```bash
npm install
npm run dev   # http://localhost:3000
```
