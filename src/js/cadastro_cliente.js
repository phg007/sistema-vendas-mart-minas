// ════ CADASTRO DE CLIENTES ════

function rCadastroCliente(){
  // Página estática — apenas garante que os selects tenham um valor padrão ao abrir.
  const uf=document.getElementById('cc-uf'); if(uf && !uf.value) uf.value='MG';
}

function limparCadCli(){
  ['cc-nm','cc-doc','cc-ie','cc-cid','cc-bai','cc-log','cc-num'].forEach(id=>{
    const el=document.getElementById(id); if(el) el.value='';
  });
  const uf=document.getElementById('cc-uf');   if(uf) uf.value='MG';
  const at=document.getElementById('cc-ativ'); if(at) at.selectedIndex=0;
  const sg=document.getElementById('cc-segm'); if(sg) sg.selectedIndex=0;
  // Formas de pagamento: volta ao padrão (3 liberadas; boleto continua travado)
  const cart=document.getElementById('cc-pay-carteira'); if(cart) cart.checked=true;
  const cred=document.getElementById('cc-pay-credito');  if(cred) cred.checked=true;
  const deb =document.getElementById('cc-pay-debito');   if(deb)  deb.checked=true;
  const bol =document.getElementById('cc-pay-boleto');   if(bol)  bol.checked=false;
}

function salvarCadCli(){
  const nm  = document.getElementById('cc-nm')?.value.trim();
  const doc = document.getElementById('cc-doc')?.value.trim();
  if(!nm){toast('Informe a Razão Social');return;}
  if(!doc){toast('Informe o CNPJ');return;}

  const ie   = document.getElementById('cc-ie')?.value.trim()   || '';
  const ativ = document.getElementById('cc-ativ')?.value        || 'Mercearia';
  const segm = document.getElementById('cc-segm')?.value        || 'Televendas';
  const uf   = document.getElementById('cc-uf')?.value          || '';
  const cid  = document.getElementById('cc-cid')?.value.trim()  || '';
  const bai  = document.getElementById('cc-bai')?.value.trim()  || '';
  const log  = document.getElementById('cc-log')?.value.trim()  || '';
  const num  = document.getElementById('cc-num')?.value.trim()  || '';

  const pays=[];
  if(document.getElementById('cc-pay-carteira')?.checked) pays.push('Carteira Digital');
  if(document.getElementById('cc-pay-credito')?.checked)  pays.push('Cartão de Crédito');
  if(document.getElementById('cc-pay-debito')?.checked)   pays.push('Cartão de Débito');
  if(document.getElementById('cc-pay-boleto')?.checked)   pays.push('Boleto');
  if(!pays.length){toast('Selecione ao menos uma forma de pagamento');return;}
  const pay=pays[0]==='Carteira Digital'?'carteira':pays[0]==='Cartão de Crédito'?'credito':pays[0]==='Cartão de Débito'?'debito':'boleto';

  const addr=[log && (log+(num?', '+num:'')), bai].filter(Boolean).join(' — ') || '—';
  const cid_mun=(cid && uf) ? `${cid}/${uf}` : (cid || '');

  const cli=api.clients.create({nm, doc, seg:ativ, pay_def:pay, addr, cid_mun});
  // Campos extras do cadastro fiscal (não suportados pelo create padrão)
  api.clients.update(cli.id, {ie, segm, uf, cidade:cid, bairro:bai, logradouro:log, numero:num, pay_methods:pays});

  toast(`Cliente "${nm}" cadastrado com sucesso`);
  limparCadCli();

  if(typeof rClients==='function') rClients();
  const b=document.getElementById('cl-total'); if(b) b.textContent=api.clients.list().length;
}
