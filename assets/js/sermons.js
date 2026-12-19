(async function(){ const {db,h}=window.WLBC;
  const s=await db.getSermons(); const el=document.getElementById('sermons');
  if(!s.length){ el.innerHTML='<p class="empty">Sermons will appear here soon.</p>'; return; }
  el.innerHTML=s.map(x=>`<div class="card">${x.media_url?`<div style="margin-bottom:12px">${h.mediaHTML(x.media_url,x.media_type||'video')}</div>`:''}<div class="who">${h.esc(x.preacher||'')} ${x.preached_on?'· '+h.fmtDate(x.preached_on):''}</div><h3 style="margin:4px 0 8px">${h.esc(x.title)}</h3>${x.scripture?`<p class="muted">${h.esc(x.scripture)}</p>`:''}</div>`).join('');
})();
