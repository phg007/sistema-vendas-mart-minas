// ════ NAVIGATION ════

function go(pid,el){
  if(pid==='metas-equipe'&&!can('set_meta')){denyRole();return;}
  if(pid==='metas-supervisores'&&!can('set_supervisor_meta')){denyRole();return;}
  if(pid==='campanhas'&&!can('create_campaign')){denyRole();return;}
  document.querySelectorAll('.pg').forEach(p=>p.classList.remove('on'));
  document.querySelectorAll('.nv').forEach(n=>n.classList.remove('on'));
  const pg=document.getElementById('pg-'+pid);if(pg)pg.classList.add('on');
  if(el)el.classList.add('on');
  else{const n=document.querySelector(`[data-pg="${pid}"]`);if(n)n.classList.add('on');}
  closeNotif();
  ({dashboard:rDash,pedidos:()=>{rOrdList();setTimeout(()=>{rObCl();populateLojas();loadAIRecs();rOI();},40);},clientes:rClients,inativos:rInat,'cadastro-cliente':rCadastroCliente,oportunidades:rOportunidades,analise:rAnalise,ia:rIA,agenda:rAgenda,metas:rMetas,'metas-equipe':rMetasEquipe,'metas-supervisores':rMetasSupervisores,campanhas:rCampanhas,perfil:rPerfil}[pid]||function(){})();
}

// Mostra/esconde entradas do menu conforme a role do usuário logado
function syncNav(){
  const nv=document.getElementById('nv-metas-equipe');
  if(nv)nv.style.display=can('set_meta')?'flex':'none';
  const nvs=document.getElementById('nv-metas-supervisores');
  if(nvs)nvs.style.display=can('set_supervisor_meta')?'flex':'none';
  const nvc=document.getElementById('nv-campanhas');
  if(nvc)nvc.style.display=can('create_campaign')?'flex':'none';
}

// ══════════════════════════════════
// DASHBOARD
// ══════════════════════════════════
