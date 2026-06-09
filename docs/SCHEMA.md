# SCHEMA — Modelo de Dados do Mart Minas

Este documento descreve o **shape** de cada entidade de domínio usada pelo portal
e propõe o mapeamento para tabelas SQL quando o ERP/Supabase entrar no lugar
dos arrays em memória.

> Toda leitura/escrita passa por `src/data/api.js`. Ao migrar para o banco,
> apenas esse arquivo muda — a UI continua igual (adiciona `await`).

---

## Entidades

| Entidade      | Array JS         | Tabela SQL sugerida   | Facade              |
|---------------|------------------|-----------------------|---------------------|
| Cliente       | `CLIENTS`        | `clients`             | `api.clients`       |
| Pedido        | `ORDERS`         | `orders` + `order_items` | `api.orders`     |
| Produto       | `PRODS`          | `products`            | `api.products`      |
| Recebível     | `RECV`           | `receivables`         | `api.receivables`   |
| Perfil        | `PROFILE`        | `users` (linha logada)| `api.profile`       |
| Vendedor      | `TEAM`           | `users` (role=vendedor)| `api.team`         |
| Meta mensal   | `TEAM_METAS`     | `meta_monthly`        | `api.team.*MonthlyMeta` |
| Meta campanha vendedor | `CAMP_METAS_TEAM` | `meta_campaign_user` | `api.team.*CampMeta` |
| Supervisor    | `SUPERVISORS`    | `users` (role=supervisor) | `api.supervisors` |
| Meta supervisor mensal | `SUP_METAS` | `meta_monthly` | `api.supervisors.*MonthlyMeta` |
| Meta supervisor campanha | `SUP_CAMP_METAS` | `meta_campaign_user` | `api.supervisors.*CampMeta` |
| Meta departamento mensal | `DEPT_META_MENSAL` | `meta_department_monthly` | `api.department.*MonthlyMeta` |
| Meta departamento campanha | `DEPT_CAMP_META` | `meta_department_campaign` | `api.department.*CampMeta` |
| Campanha      | `CAMPANHAS`      | `campaigns`           | `api.campaigns`     |
| Agenda        | `AGENDA`         | `agenda_entries`      | `api.agenda`        |
| Loja          | `LOJAS`          | `stores`              | `api.stores`        |
| Notificação   | `NOTIFS`         | `notifications`       | `api.notifications` |

---

## CLIENTS (`api.clients`)

```js
{
  id:       1,                             // PK
  nm:       'Supermercado Central Ltda.',  // razão social / nome fantasia
  doc:      '12.345.678/0001-90',          // CNPJ
  cv:       'A',                           // curva ABC (A|B|C)
  ld:       2,                             // dias desde o último pedido
  tk:       4800,                          // ticket médio (R$)
  tot:      48,                            // total de pedidos no histórico
  seg:      'Supermercado',                // segmento
  tip:      'Alta demanda de limpeza...',  // insight/recomendação (IA)
  inativo:  false,                         // derivado: ld >= 15
  cred:     15000,                         // limite de crédito (R$)
  addr:     'Av. Afonso Pena, 1234 ...',   // endereço
  tel:      '(31) 3333-4444',              // telefone
  obs:      '',                            // observação livre
  cid_mun:  'Belo Horizonte/MG',           // cidade/UF
  pay_def:  '28d',                         // condição preferida
}
```

**SQL `clients`:**
```sql
CREATE TABLE clients (
  id          SERIAL PRIMARY KEY,
  nm          TEXT NOT NULL,
  doc         VARCHAR(18) UNIQUE,          -- CNPJ
  cv          CHAR(1) CHECK (cv IN ('A','B','C')),
  seg         TEXT,
  tip         TEXT,
  cred        NUMERIC(12,2) DEFAULT 0,
  addr        TEXT,
  tel         TEXT,
  obs         TEXT,
  cid_mun     TEXT,
  pay_def     TEXT,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);
-- ld, tk, tot, inativo: derivados via VIEW a partir de orders.
```

---

## ORDERS (`api.orders`)

```js
{
  id:    'MM-2850',             // PK textual
  cid:   14,                    // FK clients.id
  cl:    'Atacado Betim Sul',   // denormalizado (cache do nome)
  dt:    'Hoje',                // data amigável — em SQL seria created_at
  st:    'con',                 // pen|con|pro|del|can
  pay:   '30/60 dias',          // condição de pagamento (rótulo)
  del:   '1 dia útil',          // prazo de entrega
  disc:  8,                     // desconto (%)
  loja:  'CD Betim',            // loja de faturamento (rótulo)
  obs:   '',                    // observação
  val:   12345.67,              // total com desconto — calculado
  items: [{sku:'ARR-TIO-5KG', qty:100}, ...],
}
```

**SQL `orders` + `order_items`:**
```sql
CREATE TABLE orders (
  id           VARCHAR(16) PRIMARY KEY,
  client_id    INT NOT NULL REFERENCES clients(id),
  status       VARCHAR(3) CHECK (status IN ('pen','con','pro','del','can')),
  pay          TEXT,
  delivery     TEXT,
  discount_pct NUMERIC(5,2) DEFAULT 0,
  store        VARCHAR(16),
  obs          TEXT,
  total        NUMERIC(12,2),
  created_at   TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE order_items (
  order_id VARCHAR(16) REFERENCES orders(id) ON DELETE CASCADE,
  sku      VARCHAR(32) REFERENCES products(sku),
  qty      INT NOT NULL,
  pk       VARCHAR(3),            -- un|cx|cj|fd (embalagem)
  packs    INT,                   -- qtd de embalagens (antes de multiplicar)
  PRIMARY KEY (order_id, sku)
);
```

---

## PRODS (`api.products`)

```js
{
  sku:  'ARR-TIO-5KG',     // PK
  nm:   'Arroz Tio João 5kg',
  pr:   24.90,             // preço atacado (R$)
  un:   'pct',             // unidade de venda (un|pct|cx|fd|kg)
  cat:  'Alimentos',       // categoria
  stk:  340,               // estoque atual
  min:  100,               // estoque mínimo
  giro: 220,               // saída mensal média
  marg: 18,                // margem bruta (%)
  forn: 'Camil',           // fornecedor
}
```

**SQL `products`:**
```sql
CREATE TABLE products (
  sku     VARCHAR(32) PRIMARY KEY,
  nm      TEXT NOT NULL,
  pr      NUMERIC(10,2),
  un      VARCHAR(4),
  cat     TEXT,
  stk     INT DEFAULT 0,
  min_stk INT DEFAULT 0,
  giro    INT DEFAULT 0,
  marg    NUMERIC(5,2),
  forn    TEXT
);
```

---

## RECV (`api.receivables`)

```js
{
  cl:  'Atacado Betim Sul',   // denormalizado
  due: '15/05',               // vencimento (DD/MM)
  val: 12345.67,              // valor
  st:  'con',                 // pen|con|del|can
  ord: 'MM-2850',             // FK orders.id
}
```

**SQL `receivables`:**
```sql
CREATE TABLE receivables (
  id        SERIAL PRIMARY KEY,
  order_id  VARCHAR(16) NOT NULL REFERENCES orders(id),
  due_date  DATE NOT NULL,
  val       NUMERIC(12,2) NOT NULL,
  status    VARCHAR(3) CHECK (status IN ('pen','con','del','can')),
  created_at TIMESTAMPTZ DEFAULT now()
);
```

---

## PROFILE (`api.profile`)

```js
{
  nm:         'Gustavo Costa',
  email:      'gustavo@gmail.com',
  tel:        '(31) 9 9199-8465',
  meta:       850000,       // meta mensal (R$)
  comm:       0.05,         // taxa de comissão
  region:     'BH / Grande BH / Interior MG',
  fat:        918430,       // faturado no mês atual (derivado)
  codigo:     'VN-0142',    // código interno
  cargo:      'Analista de Carteira — Vendas Internas',
  admissao:   '2022-03-15',
  supervisor: 'Rafael Almeida',
  role:       'vendedor',   // vendedor|supervisor|gerencial
  supId:      'SP-001',     // quando role=supervisor
}
```

**SQL `users`:**
```sql
CREATE TABLE users (
  id          SERIAL PRIMARY KEY,
  codigo      VARCHAR(10) UNIQUE NOT NULL,    -- VN-xxxx / SP-xxx
  nm          TEXT NOT NULL,
  email       TEXT UNIQUE,
  tel         TEXT,
  cargo       TEXT,
  region      TEXT,
  role        VARCHAR(12) CHECK (role IN ('vendedor','supervisor','gerencial')),
  supervisor_id INT REFERENCES users(id),
  store_n     VARCHAR(8),                     -- loja padrão
  admissao    DATE,
  comm        NUMERIC(5,4) DEFAULT 0.05,
  created_at  TIMESTAMPTZ DEFAULT now()
);
-- fat (faturamento mês): VIEW a partir de orders do mês corrente.
```

---

## TEAM (`api.team`) — vendedores subordinados

```js
{ nm:'Gustavo Costa', cod:'VN-0142', loja:'251' }
```

É apenas uma projeção de `users` onde `supervisor_id = <supervisor_logado>.id`.

---

## SUPERVISORS (`api.supervisors`)

```js
{ nm:'Rafael Almeida', cod:'SP-001', regional:'Regional Norte' }
```

Projeção de `users` onde `role = 'supervisor'`.

---

## Metas — mensal e por campanha

Três camadas, mesmas tabelas:

### `meta_monthly` (vendedor OU supervisor)

```js
TEAM_METAS = { 'VN-0142': { '2026-04': 850000 } }
SUP_METAS  = { 'SP-001':  { '2026-04': 7300000 } }
```

```sql
CREATE TABLE meta_monthly (
  user_codigo  VARCHAR(10) REFERENCES users(codigo),
  ano_mes      CHAR(7) NOT NULL,           -- 'YYYY-MM'
  valor        NUMERIC(14,2) NOT NULL,
  created_by   VARCHAR(10) REFERENCES users(codigo),
  updated_at   TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (user_codigo, ano_mes)
);
```

### `meta_campaign_user`

```js
CAMP_METAS_TEAM = { topLinhas: { 'VN-0142': 20000 } }
SUP_CAMP_METAS  = { topLinhas: { 'SP-001':  186000 } }
```

```sql
CREATE TABLE meta_campaign_user (
  campaign_k   VARCHAR(32) REFERENCES campaigns(k),
  user_codigo  VARCHAR(10) REFERENCES users(codigo),
  valor        NUMERIC(14,2) NOT NULL,
  updated_at   TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (campaign_k, user_codigo)
);
```

### `meta_department_*`

```js
DEPT_META_MENSAL = { '2026-04': 26500000 }
DEPT_CAMP_META   = { topLinhas: 673000 }
```

```sql
CREATE TABLE meta_department_monthly (
  ano_mes CHAR(7) PRIMARY KEY,
  valor   NUMERIC(14,2) NOT NULL
);

CREATE TABLE meta_department_campaign (
  campaign_k VARCHAR(32) REFERENCES campaigns(k) PRIMARY KEY,
  valor      NUMERIC(14,2) NOT NULL
);
```

---

## CAMPANHAS (`api.campaigns`)

```js
{
  k:        'topLinhas',     // PK (slug gerado no create)
  nm:       'Top Linhas',
  sub:      'Meta por linha — 5 linhas (R$)',
  def:      20000,           // meta padrão por vendedor
  desc:     '...',           // descrição/regra completa
  tipo:     'fat',           // fat|qtd|linhas|rank|cli
  filtro:   'cat',           // todos|forn|cat|sku
  filtroVal:'Alimentos',
  filtroLbl:'Categoria: Alimentos',
  ini:      '2026-04-01',    // data início (opcional; vazio = mensal recorrente)
  fim:      '2026-04-30',
  premio:   'R$ 500 + 0,2%...',
}
```

```sql
CREATE TABLE campaigns (
  k         VARCHAR(32) PRIMARY KEY,
  nm        TEXT NOT NULL,
  sub       TEXT,
  descricao TEXT,
  tipo      VARCHAR(8) CHECK (tipo IN ('fat','qtd','linhas','rank','cli')),
  filtro    VARCHAR(8),        -- todos|forn|cat|sku
  filtro_val TEXT,
  meta_padrao NUMERIC(12,2),
  data_ini  DATE,
  data_fim  DATE,
  premio    TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

---

## AGENDA (`api.agenda`)

```js
{
  time: '09:00',                      // HH:MM
  cl:   'Atacadão do Povo',           // nome livre ou 'Geral'
  type: 'Visita',                     // Visita|Ligação|Cobrança|Follow-up|...
  note: 'Renovação mensal — ...',
  done: false,
  prio: 'normal',                     // urgente|normal|baixa
}
```

```sql
CREATE TABLE agenda_entries (
  id          SERIAL PRIMARY KEY,
  user_codigo VARCHAR(10) REFERENCES users(codigo),
  data        DATE NOT NULL,
  hora        TIME NOT NULL,
  client_id   INT REFERENCES clients(id),     -- null quando 'Geral'
  tipo        TEXT,
  nota        TEXT,
  prioridade  VARCHAR(8) CHECK (prioridade IN ('urgente','normal','baixa')),
  done        BOOLEAN DEFAULT false
);
```

---

## LOJAS (`api.stores`)

```js
{ n:'251', nm:'Serrano', m:1.00 }  // m = multiplicador regional
```

```sql
CREATE TABLE stores (
  n          VARCHAR(8) PRIMARY KEY,
  nm         TEXT NOT NULL,
  multi      NUMERIC(5,3) DEFAULT 1.000       -- fator de preço regional
);
```

---

## NOTIFS (`api.notifications`)

```js
{ bg:'var(--amb-l)', ttl:'...', sb:'...', tm:'10 min', fn:()=>{} }
```

> Em produção, `fn` vira rota/URL. Notificações serão servidas pelo
> backend e a UI não pode armazenar callbacks.

```sql
CREATE TABLE notifications (
  id          SERIAL PRIMARY KEY,
  user_codigo VARCHAR(10) REFERENCES users(codigo),
  icon        VARCHAR(16),                     -- 'stk-crit','ord-con','fin-warn'...
  titulo      TEXT NOT NULL,
  subtitulo   TEXT,
  route       TEXT,                            -- rota interna ao clicar
  read        BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT now()
);
```

---

## UI STATE (fora do banco)

Declarado em `src/data/state.js` (a ser renomeado para `ui_state.js`):

```js
OI, selCid, selLoja, disc         // builder de pedido
ordFilter, clF, inatF             // filtros de tela
chatHist, inatObs                 // IA + observações em edição
```

Essas variáveis vivem apenas em memória/sessão — **não** são persistidas.

---

## Roteiro de migração (quando o ERP/Supabase chegar)

1. Subir schema acima (`psql < init.sql`) e popular com o seed atual.
2. Instalar `@supabase/supabase-js` e criar `src/data/client.js` com a instância.
3. Reescrever `src/data/api.js` — cada função vira `async` e faz `.select()` / `.insert()` / `.update()`.
4. Na UI, adicionar `await` em cada chamada de `api.*`.
5. Remover os arquivos de seed (`clients.js`, `orders.js`, `products.js` etc.) — mantendo apenas `constants.js` (rótulos) e `state.js` (UI state).
6. Ajustar autenticação — `PROFILE` passa a vir de `supabase.auth.getUser()` + join com `users`.

Nenhum arquivo da pasta `src/js/` (UI) precisa ser reescrito — só receber `await`.
