(async function(){ const {db,h}=window.WLBC;
  const all=await db.getEvents(false); const now=new Date();
  const up=all.filter(e=>new Date(e.starts_at)>=now).sort((a,b)=>new Date(a.starts_at)-new Date(b.starts_at));
  const past=all.filter(e=>new Date(e.starts_at)<now);

  const row = e => `<a class="ev${e.flyer_url ? ' ev-flyer' : ''}" href="event.html?slug=${encodeURIComponent(e.slug)}">
    ${e.flyer_url ? `<img class="ev-thumb" src="${h.esc(e.flyer_url)}" alt="" loading="lazy">` : ''}
    <div class="when">${h.fmtDate(e.starts_at)}</div>
    <div class="what"><h4>${h.esc(e.title)}</h4><p>${h.esc(e.location||'')}</p></div>
    <span class="tag">${h.esc(e.category||'Event')}</span></a>`;

  document.getElementById('upcoming').innerHTML = up.length ? up.map(row).join('') : '<p class="empty">No upcoming events posted yet.</p>';
  document.getElementById('past').innerHTML = past.length ? past.map(row).join('') : '<p class="empty">No past events to show.</p>';
})();
