# Arquitetura — Mart Minas Força de Vendas

## Decisões atuais

### HTML/CSS/JS vanilla (sem framework)
O sistema foi desenvolvido como um único arquivo HTML autocontido para facilitar demonstração e portabilidade interna. Nesta fase de organização, o código foi separado em módulos sem alterar o comportamento — cada arquivo JS é carregado via `<script src>` em desenvolvimento e concatenado pelo build script em produção.

**Vantagens da abordagem atual:**
- Zero dependências de runtime
- Funciona abrindo o arquivo localmente sem servidor
- Qualquer desenvolvedor consegue ler e manter sem onboarding

**Limitações:**
- Estado global (sem reatividade declarativa)
- Sem tipagem estática
- Sem bundler (tree-shaking, minificação manual)

---

## Caminhos de evolução

### Caminho A — Manter vanilla, adicionar banco
Conectar `data.js` ao Supabase via fetch REST. É o menor esforço com maior impacto imediato — dados reais, autenticação, sem reescrever a UI.

```
Esforço: baixo (1-2 semanas)
Resultado: sistema em produção com dados reais
```

### Caminho B — Migrar para React + Vite
Reescrever os componentes HTML como `.jsx`, manter a lógica de negócio dos módulos JS e usar TailwindCSS para o design system.

```
Esforço: médio (3-4 semanas)
Resultado: componentes reutilizáveis, hot reload, melhor DX
```

### Caminho C — Next.js (fullstack)
Aproveitar Server Components, API Routes e autenticação nativa. Ideal se houver necessidade de múltiplos vendedores com dados isolados por loja.

```
Esforço: alto (4-8 semanas)
Resultado: plataforma escalável com SSR, auth e banco integrados
```

---

## Convenções de nomenclatura

| Contexto | Padrão | Exemplo |
|---|---|---|
| Funções de render | prefixo `r` + módulo | `rDash()`, `rClients()`, `rInat()` |
| Funções de abertura | prefixo `open` | `openOrdDtl()`, `openSelCl()` |
| Funções de ação | verbo direto | `confirmOrder()`, `saveAnotacao()` |
| Variáveis de estado | camelCase curto | `OI`, `selCid`, `disc`, `inatF` |
| IDs no DOM | kebab-case | `ob-client`, `d-kpis`, `ag-today` |
| Classes CSS | kebab-case | `.kpi-val`, `.ia-bot-bbl`, `.ina-item` |

---

## Fluxo de dados atual (vanilla)

```
Evento do usuário (click/input)
        ↓
Função de handler (ex: addOI, confirmOrder)
        ↓
Mutação do estado global (OI[], CLIENTS[], ORDERS[])
        ↓
Chamada de render (rOI(), rDash(), rOrdList())
        ↓
innerHTML sobrescrito no DOM
```

Ao migrar para React, este padrão se torna:
```
useState / useReducer → componente re-renderiza automaticamente
```

---

## API Claude (Anthropic)

Três pontos de integração com a API:

| Módulo | Uso | Modelo |
|---|---|---|
| `ia_import.js` | Analisa cotação (PDF/imagem/texto) e extrai itens | claude-sonnet-4-20250514 |
| `ia_chat.js` | Chat de suporte ao vendedor com fallback local | claude-sonnet-4-20250514 |
| `analise.js` | Gera resumo gerencial em linguagem natural | claude-sonnet-4-20250514 |

**Header obrigatório para uso direto do browser:**
```js
'anthropic-dangerous-direct-browser-allowed': 'true'
```

Em produção, mover as chamadas para uma API Route (Next.js) ou endpoint Node.js para proteger a chave.
