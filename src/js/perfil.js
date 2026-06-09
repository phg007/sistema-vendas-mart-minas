// ════ PERFIL ════

const ROLE_HINTS={
  vendedor:   'Uso operacional — sem edição de metas, campanhas ou preços.',
  supervisor: 'Pode editar metas mensais e metas de campanhas ativas.',
  gerente:    'Acesso total — cria campanhas e ajusta preços.',
};

function rPerfil(){
  const av=document.getElementById('pf-av');if(av)av.textContent=PROFILE.nm.split(' ').map(n=>n[0]).slice(0,2).join('');
  const nm=document.getElementById('pf-nm-display');if(nm)nm.textContent=PROFILE.nm;
  document.getElementById('pf-name').value=PROFILE.nm;
  document.getElementById('pf-email').value=PROFILE.email;
  document.getElementById('pf-tel').value=PROFILE.tel;
  document.getElementById('pf-meta').value=PROFILE.meta;
  document.getElementById('pf-comm').value=PROFILE.comm;
  document.getElementById('pf-region').value=PROFILE.region;
  const rs=document.getElementById('pf-role');if(rs)rs.value=PROFILE.role||'vendedor';
  const rh=document.getElementById('pf-role-hint');if(rh)rh.textContent=ROLE_HINTS[PROFILE.role||'vendedor']||'';
  // Meta e comissão só são editáveis por quem pode definir meta
  const canMeta=can('set_meta');
  ['pf-meta','pf-comm'].forEach(id=>{const el=document.getElementById(id);if(el){el.disabled=!canMeta;el.style.opacity=canMeta?'1':'.55';el.style.cursor=canMeta?'text':'not-allowed';}});
}

function savePerfil(){
  const patch={
    nm:    document.getElementById('pf-name').value||PROFILE.nm,
    email: document.getElementById('pf-email').value||PROFILE.email,
    tel:   document.getElementById('pf-tel').value||PROFILE.tel,
    region:document.getElementById('pf-region').value||PROFILE.region,
  };
  if(can('set_meta')){
    patch.meta=parseFloat(document.getElementById('pf-meta').value)||PROFILE.meta;
    patch.comm=parseFloat(document.getElementById('pf-comm').value)||PROFILE.comm;
  }
  const rs=document.getElementById('pf-role');
  if(rs&&ROLES[rs.value])patch.role=rs.value;
  api.profile.update(patch);
  rPerfil();updateSB();rDash();syncNav();toast('Perfil atualizado com sucesso');
}

// ══════════════════════════════════
// NOTIFICATIONS
// ══════════════════════════════════
