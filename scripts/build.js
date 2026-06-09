#!/usr/bin/env node
/**
 * scripts/build.js
 * Concatena todos os módulos (dados + UI) e gera public/index.html (bundle único).
 *
 * Estrutura final:
 *   <header topbar/>
 *   <div class="layout">
 *     <aside sidebar/>
 *     <main id="app-main"> {{PAGES}} </main>
 *   </div>
 *   {{MODAIS}}
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT  = path.join(ROOT, 'public', 'index.html');

const CSS_FILE = path.join(ROOT, 'src/css/main.css');

const PAGES_ORDER = [
  'page_dashboard', 'page_pedidos', 'page_clientes', 'page_inativos', 'page_cadastro_cliente',
  'page_oportunidades',
  'page_analise', 'page_ia',
  'page_agenda', 'page_metas', 'page_metas_equipe', 'page_metas_supervisores', 'page_campanhas', 'page_perfil',
];
const MODALS_ORDER = ['modals', 'modal_anotacao'];

const DATA_ORDER = [
  'constants', 'products', 'clients', 'orders', 'receivables',
  'agenda', 'profile', 'team', 'notifications', 'ui_state',
  'leads',
  'api',
];

const JS_ORDER = [
  'utils', 'navigation', 'dashboard',
  'pedidos', 'ia_import', 'clientes', 'inativos', 'cadastro_cliente',
  'oportunidades',
  'analise', 'ia_chat',
  'agenda', 'metas', 'perfil',
];

const readComp = name => {
  const file = path.join(ROOT, 'src/components', name + '.html');
  if (!fs.existsSync(file)) { console.warn(`  ! ${name}.html não encontrado`); return ''; }
  console.log(`  + components/${name}.html`);
  return fs.readFileSync(file, 'utf8');
};

console.log('Mart Minas — Build iniciado...\n');

// CSS
const css = fs.readFileSync(CSS_FILE, 'utf8');
console.log(`CSS: ${css.split('\n').length} linhas`);

// Shell + páginas + modais
let shellHtml = readComp('shell');
const pagesHtml  = PAGES_ORDER.map(readComp).join('\n');
const modalsHtml = MODALS_ORDER.map(readComp).join('\n');

// Injeta páginas no placeholder da shell
if (!shellHtml.includes('{{PAGES}}')) {
  console.warn('  ! shell.html não contém placeholder {{PAGES}} — anexando ao final');
  shellHtml += pagesHtml;
} else {
  shellHtml = shellHtml.replace('<!-- {{PAGES}} -->', pagesHtml);
}

// Dados + UI
let dataBundle = '';
for (const mod of DATA_ORDER) {
  const file = path.join(ROOT, 'src/data', mod + '.js');
  if (fs.existsSync(file)) {
    dataBundle += `\n// ════ DATA: ${mod} ════\n` + fs.readFileSync(file, 'utf8') + '\n';
    console.log(`  + data/${mod}.js`);
  } else {
    console.warn(`  ! data/${mod}.js não encontrado`);
  }
}

let jsBundle = '';
for (const mod of JS_ORDER) {
  const file = path.join(ROOT, 'src/js', mod + '.js');
  if (fs.existsSync(file)) {
    jsBundle += `\n// ════ MODULE: ${mod} ════\n` + fs.readFileSync(file, 'utf8') + '\n';
    console.log(`  + js/${mod}.js`);
  } else {
    console.warn(`  ! js/${mod}.js não encontrado`);
  }
}
// Dispara o render inicial depois de todos os módulos definidos
jsBundle += '\n// ════ BOOT ════\nbootApp();\n';

// Monta HTML final
const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <title>Mart Minas — Força de Vendas</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Sora:wght@600;700;800&display=swap" rel="stylesheet">
  <style>
${css}
  </style>
</head>
<body>
${shellHtml}
${modalsHtml}
  <div class="toast" id="toast"></div>
  <script>
${dataBundle}
${jsBundle}
  </script>
</body>
</html>`;

fs.mkdirSync(path.join(ROOT, 'public'), { recursive: true });
fs.writeFileSync(OUT, html, 'utf8');
const kb = (fs.statSync(OUT).size / 1024).toFixed(1);
console.log(`\nBuild concluído: public/index.html (${kb} KB)`);
