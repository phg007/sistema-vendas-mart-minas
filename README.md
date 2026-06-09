# Mart Minas — Portal de Vendas
Sistema web para gestão comercial de vendedores internos do Mart Minas Atacado e Varejo.

---

## Estrutura do Projeto

```
mart-minas/
├── index.html              ← Ponto de entrada (desenvolvimento)
├── package.json
├── .gitignore
│
├── public/
│   └── index.html          ← Bundle gerado (npm run build)
│
├── scripts/
│   └── build.js            ← Empacota tudo em um único HTML
│
├── src/
│   ├── css/
│   │   └── main.css        ← Todo o CSS do sistema
│   │
│   ├── data/               ← "Banco de dados" simulado (um arquivo por entidade)
│   │   ├── constants.js    ← SLBL, SCLS, PAYLBL, CATEGORIAS, LOJAS
│   │   ├── products.js     ← PRODS — catálogo completo (58 SKUs)
│   │   ├── clients.js      ← CLIENTS — carteira (30 clientes)
│   │   ├── orders.js       ← ORDERS — pedidos (36 pedidos, val calculado)
│   │   ├── receivables.js  ← RECV — recebíveis (23 títulos)
│   │   ├── routes.js       ← ROTA — visitas do dia
│   │   ├── agenda.js       ← AGENDA — compromissos do dia
│   │   ├── profile.js      ← PROFILE + CHART — perfil do vendedor e histórico
│   │   ├── notifications.js← NOTIFS — alertas do topbar
│   │   └── state.js        ← OI, selCid, disc, filtros, chatHist, inatObs
│   │
│   ├── js/                 ← Módulos JavaScript de UI (um por domínio)
│   │   ├── utils.js        ← Toast, modais, busca global, notificações, boot
│   │   ├── navigation.js   ← Roteamento entre páginas (go, renderPage)
│   │   ├── dashboard.js    ← KPIs, gráficos, resumo do dia
│   │   ├── pedidos.js      ← Builder de pedidos, lista, cotação
│   │   ├── ia_import.js    ← Importação de cotações via IA (PDF/Excel/foto)
│   │   ├── clientes.js     ← Carteira, detalhes, seletor, cadastro
│   │   ├── inativos.js     ← Módulo de reativação com observações
│   │   ├── rotas.js        ← Rota do dia e check-in de visitas
│   │   ├── financeiro.js   ← Recebíveis e margens por categoria
│   │   ├── analise.js      ← Análise gerencial com IA
│   │   ├── ia_chat.js      ← Assistente IA em linguagem natural
│   │   ├── agenda.js       ← Agenda e modal de anotações
│   │   ├── metas.js        ← Metas mensais e composição de comissão
│   │   └── perfil.js       ← Dados do vendedor e configurações
│   │
│   └── components/         ← HTML por página/componente
│       ├── shell.html          ← Topbar e sidebar (estrutura fixa)
│       ├── page_dashboard.html
│       ├── page_pedidos.html
│       ├── page_clientes.html
│       ├── page_inativos.html
│       ├── page_rotas.html
│       ├── page_financeiro.html
│       ├── page_analise.html
│       ├── page_ia.html
│       ├── page_agenda.html
│       ├── page_metas.html
│       ├── page_perfil.html
│       ├── modals.html         ← Cotação, seletor de cliente, detalhe de pedido
│       └── modal_anotacao.html ← Modal de nova anotação na agenda
│
└── docs/
    ├── ARCHITECTURE.md     ← Decisões de arquitetura
    └── ROADMAP.md          ← Próximos passos e integrações
```

### Pasta `src/data/` — Banco de dados simulado

Cada arquivo concentra **uma entidade** de negócio. A ordem de carregamento importa
(definida em `index.html` e em `scripts/build.js`):

1. `constants.js`      — rótulos e classes
2. `products.js`       — catálogo (usado pelos pedidos)
3. `clients.js`        — carteira (usada pelos pedidos)
4. `orders.js`         — pedidos (resolve `val` e `cl` a partir de produtos/clientes)
5. `receivables.js`    — recebíveis (resolve `val` a partir dos pedidos)
6. `routes.js`, `agenda.js`, `profile.js`, `notifications.js`, `state.js`

Esse formato foi escolhido para facilitar a **migração futura ao Supabase/Postgres**:
cada arquivo corresponde a uma tabela. Para migrar, basta substituir o array por uma
chamada async que carrega a tabela equivalente.

---

## Como rodar localmente

```bash
# Instalar dependências (apenas serve + eslint)
npm install

# Rodar em modo desenvolvimento (http://localhost:3000)
npm run dev

# Gerar bundle único para produção (public/index.html)
npm run build
```

> **Nota:** Em desenvolvimento, o `index.html` na raiz carrega os arquivos separados via `<script src>`. O bundle de produção em `public/index.html` é um arquivo único autocontido, igual ao formato anterior.

---

## Módulos JavaScript

| Arquivo | Responsabilidade |
|---|---|
| `src/data/*` | "Banco de dados" simulado (ver seção acima) — um arquivo por entidade |
| `navigation.js` | Função `go()` e `renderPage()` — troca de páginas sem reload |
| `dashboard.js` | KPIs, gráfico de faturamento, top produtos, inativos prioritários |
| `pedidos.js` | Builder de pedido, busca de produto, cotação, confirmação, lista |
| `ia_import.js` | Upload de arquivo/texto, análise via API Claude, fluxo de perguntas |
| `clientes.js` | Grid de clientes, filtros, detalhe, cadastro, seletor de cliente |
| `inativos.js` | Lista de inativos, observações editáveis, ações de reativação |
| `rotas.js` | Rota do dia, check-in, otimização, resumo de visitas |
| `financeiro.js` | Recebíveis, quitar pagamento, margem por categoria |
| `analise.js` | Análise gerencial com IA, curva ABC, faturamento por categoria |
| `ia_chat.js` | Chat com assistente IA usando API Claude com fallback local |
| `agenda.js` | Renderização da agenda, modal de nova anotação, filtro por cliente |
| `metas.js` | Progresso da meta mensal, comissão base, bônus |
| `perfil.js` | Leitura e salvamento dos dados do vendedor |
| `utils.js` | Toast, `openM/closeM`, busca global, notificações, `sleep`, init |

---

## Próximos passos — Integração com banco de dados

### Opção 1 — Supabase (recomendado para início rápido)

```bash
npm install @supabase/supabase-js
```

Em `src/js/data.js`, substituir os arrays estáticos por chamadas à API:

```js
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'https://SEU_PROJETO.supabase.co',
  'SUA_CHAVE_PUBLICA'
)

// Exemplo: carregar clientes
export async function loadClients() {
  const { data, error } = await supabase
    .from('clientes')
    .select('*')
    .order('nome')
  if (error) throw error
  return data
}
```

### Opção 2 — API própria (Node.js + PostgreSQL)

Criar uma API REST em `api/` com Express:

```
api/
├── server.js
├── routes/
│   ├── clientes.js
│   ├── pedidos.js
│   └── produtos.js
└── db.js   ← Conexão com PostgreSQL via `pg` ou Prisma
```

### Tabelas sugeridas no banco

```sql
CREATE TABLE clientes (
  id          SERIAL PRIMARY KEY,
  nome        TEXT NOT NULL,
  cnpj        TEXT,
  segmento    TEXT,
  curva       CHAR(1) DEFAULT 'C',
  limite_credito NUMERIC(12,2),
  telefone    TEXT,
  endereco    TEXT,
  observacao  TEXT,
  criado_em   TIMESTAMP DEFAULT NOW()
);

CREATE TABLE pedidos (
  id          TEXT PRIMARY KEY,           -- ex: MM-2847
  cliente_id  INTEGER REFERENCES clientes,
  vendedor_id INTEGER,
  valor_total NUMERIC(12,2),
  desconto    NUMERIC(5,2) DEFAULT 0,
  status      TEXT DEFAULT 'pen',         -- pen|con|pro|del|can
  loja        TEXT,
  condicao_pgto TEXT,
  prazo_entrega TEXT,
  observacao  TEXT,
  criado_em   TIMESTAMP DEFAULT NOW()
);

CREATE TABLE itens_pedido (
  id          SERIAL PRIMARY KEY,
  pedido_id   TEXT REFERENCES pedidos,
  sku         TEXT NOT NULL,
  quantidade  INTEGER NOT NULL,
  preco_unit  NUMERIC(10,2),
  unidade     TEXT DEFAULT 'un'
);

CREATE TABLE produtos (
  sku         TEXT PRIMARY KEY,
  nome        TEXT NOT NULL,
  preco       NUMERIC(10,2),
  unidade     TEXT,
  categoria   TEXT,
  estoque     INTEGER DEFAULT 0,
  estoque_min INTEGER DEFAULT 0
);

CREATE TABLE agenda (
  id          SERIAL PRIMARY KEY,
  vendedor_id INTEGER,
  horario     TIME,
  tipo        TEXT,
  cliente_id  INTEGER REFERENCES clientes,
  anotacao    TEXT,
  prioridade  TEXT DEFAULT 'normal',
  concluido   BOOLEAN DEFAULT FALSE,
  data        DATE DEFAULT CURRENT_DATE
);
```

---

## Variáveis de ambiente

Criar `.env` na raiz (nunca commitar):

```env
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=sua_chave_aqui
ANTHROPIC_API_KEY=sua_chave_claude
VITE_APP_ENV=development
```

---

## Integração com Claude Code

Este projeto está pronto para ser aberto com o Claude Code:

```bash
claude
```

Sugestões de comandos para continuar o desenvolvimento:

```
> Conecte o módulo clientes.js ao Supabase
> Crie autenticação de vendedor com Supabase Auth
> Adicione validação de formulários em pedidos.js
> Migre o projeto para React com Vite
> Crie testes unitários para os módulos de pedidos
```
