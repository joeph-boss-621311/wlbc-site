// Home page: fill dynamic sections from the data layer.
(async function () {
  const { db, h, observeReveals } = window.WLBC;

  // settings → theme + welcome
  const s = await db.getSettings();
  if (s.theme_of_year) {
    const words = s.theme_of_year.split(' ');
    const last = words.pop();
    document.getElementById('hero-theme').innerHTML =
      `${h.esc(words.join(' '))} <em>${h.esc(last)}</em>`;
  }
  if (s.welcome_message) document.getElementById('welcome-body').textContent = s.welcome_message;
  if (s.pastor_name) document.getElementById('welcome-pastor').textContent = '— ' + s.pastor_name;

  // announcements
  const anns = await db.getAnnouncements();
  if (anns.length) {
    document.getElementById('ann-section').style.display = '';
    document.getElementById('ann-list').innerHTML = anns.slice(0, 3).map(a => `
      <div class="row">
        <span class="tag">${a.is_pinned ? 'Pinned' : 'Notice'}</span>
        <div><strong>${h.esc(a.title)}</strong>${a.body ? ' — ' + h.esc(a.body) : ''}</div>
      </div>`).join('');
  }

  // weekly — feature today
  const today = new Date().getDay();
  const weekly = await db.getWeekly();
  document.getElementById('weekly').innerHTML = weekly.map(w => {
    const isToday = w.day_of_week === today;
    const time = w.start_time ? w.start_time + (w.end_time ? ' – ' + w.end_time : '') : '';
    return `<div class="day${isToday ? ' today' : ''}">
      ${isToday ? '<span class="badge">Today</span>' : ''}
      <div class="d">${h.DAYS[w.day_of_week]}</div>
      <h4>${h.esc(w.name)}</h4>
      <div class="t">${h.esc(time)}</div>
    </div>`;
  }).join('');

  // events (upcoming, max 3)
  const events = (await db.getEvents(true)).slice(0, 3);
  const evEl = document.getElementById('events');
  evEl.innerHTML = events.length ? events.map(e => `
    <a class="ev${e.flyer_url ? ' ev-flyer' : ''}" href="event.html?slug=${encodeURIComponent(e.slug)}">
      ${e.flyer_url ? `<img class="ev-thumb" src="${h.esc(e.flyer_url)}" alt="" loading="lazy">` : ''}
      <div class="when">${h.fmtDate(e.starts_at)}${h.countdown(e.starts_at)}</div>
      <div class="what"><h4>${h.esc(e.title)}</h4><p>${h.esc(e.location || '')}</p></div>
      <span class="tag">${h.esc(e.category || 'Event')}</span>
    </a>`).join('') : `<p class="empty">No dated events posted yet — check back soon.</p>`;

  // fellowships (preview 6)
  const fels = await db.getFellowships();
  document.getElementById('fellowships').innerHTML = fels.map(f => `
    <div class="fel-row reveal">
      <div class="ic">${h.icon(f.icon)}</div>
      <div class="fel-body">
        <h3>${h.esc(f.name)}</h3>
        <div class="who">${h.esc(f.who || '')}</div>
        <p>${h.esc(f.description || '')}</p>
      </div>
    </div>`).join('');

  // today's devotion
  const dev = await db.getTodayDevotion();
  if (dev) {
    document.getElementById('dev-title').textContent = dev.title || 'A word for today';
    document.getElementById('dev-card').innerHTML = `
      ${dev.reference ? `<div class="who" style="color:var(--gold-deep);justify-content:center">${h.esc(dev.reference)}</div>` : ''}
      ${dev.scripture ? `<p style="font-family:var(--disp);font-style:italic;font-size:1.2rem;color:var(--ink);margin:8px 0 16px">“${h.esc(dev.scripture)}”</p>` : ''}
      ${dev.body ? `<p class="muted" style="text-align:left">${h.esc(dev.body)}</p>` : ''}`;
  } else {
    document.getElementById('devotion-section').style.display = 'none';
  }

  observeReveals();
})();
