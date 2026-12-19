(async function(){ const {db,h,observeReveals}=window.WLBC;
  const fels=await db.getFellowships();
  document.getElementById('fellowships').innerHTML=fels.map(f=>`<div class="fel-row reveal"><div class="ic">${h.icon(f.icon)}</div><div class="fel-body"><h3>${h.esc(f.name)}</h3><div class="who">${h.esc(f.who||'')}</div><p>${h.esc(f.description||'')}</p>${f.meeting_day?`<p class="who" style="color:var(--gold-deep);margin-top:10px">${h.esc(f.meeting_day)} ${h.esc(f.meeting_time||'')}</p>`:''}</div></div>`).join('');
  observeReveals();
})();
