(async function(){ const {db,h}=window.WLBC;
  const slug = new URLSearchParams(location.search).get('slug');
  const hero = document.getElementById('ev-hero'), body = document.getElementById('ev-body');
  if(!slug){ hero.innerHTML='<h1>Event not found</h1>'; return; }
  const e = await db.getEventBySlug(slug);
  if(!e){
    hero.innerHTML='<span class="eyebrow light center">Event</span><h1>Not found</h1><p>This event may have been removed.</p><p style="margin-top:14px"><a class="btn" href="events.html">All events</a></p>';
    return;
  }

  document.title = e.title + ' — WLBC Bethel';
  hero.innerHTML = `<span class="eyebrow light center">${h.fmtDate(e.starts_at,true)}</span>
    <h1>${h.esc(e.title)}</h1>${e.location?`<p>${h.esc(e.location)}</p>`:''}`;

  const share = encodeURIComponent(`*${e.title}*\n${h.fmtDate(e.starts_at,true)}\n${e.location||''}\n\n${location.href}`);

  body.innerHTML = `
    ${e.flyer_url ? `<img src="${h.esc(e.flyer_url)}" alt="${h.esc(e.title)} flyer" class="ev-poster" loading="lazy">` : ''}
    ${e.description ? `<div class="ev-desc">${h.esc(e.description).replace(/\n\n+/g,'</p><p>').replace(/\n/g,'<br>').replace(/^/,'<p>')+'</p>'}</div>` : ''}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:26px">
      <a class="btn" href="https://wa.me/?text=${share}" target="_blank" rel="noopener">Share on WhatsApp</a>
      <a class="btn dark" href="events.html">← All events</a>
    </div>`;
})();
