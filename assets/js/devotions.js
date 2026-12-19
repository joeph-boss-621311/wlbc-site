(async function(){ const {db,h}=window.WLBC;
  const list = await db.getDevotions(60);
  const today = list[0];
  const tEl = document.getElementById('dev-today');
  if(today){
    document.getElementById('dev-today-title').textContent = today.title || "Today's devotion";
    tEl.innerHTML = `
      <div class="who" style="color:var(--gold-deep)">${h.esc(today.reference||'')} ${today.devotion_date?'· '+h.fmtDate(today.devotion_date):''}</div>
      ${today.scripture?`<p style="font-family:var(--disp);font-style:italic;font-size:1.3rem;color:var(--ink);margin:10px 0 16px">“${h.esc(today.scripture)}”</p>`:''}
      ${today.body?`<p class="muted">${h.esc(today.body)}</p>`:''}
      ${today.word_of_wisdom?`<div style="margin-top:18px"><div class="who" style="color:var(--gold-deep)">Word of wisdom</div><p class="muted">${h.esc(today.word_of_wisdom)}</p></div>`:''}
      ${today.prayer_confession?`<div style="margin-top:18px"><div class="who" style="color:var(--gold-deep)">Prayer / confession</div><p class="muted">${h.esc(today.prayer_confession)}</p></div>`:''}
      ${today.further_reading?`<div style="margin-top:18px"><div class="who" style="color:var(--gold-deep)">Further reading</div><p class="muted">${h.esc(today.further_reading)}</p></div>`:''}`;
  } else { tEl.innerHTML = '<p class="empty">No devotion posted yet — check back soon.</p>'; }

  // WhatsApp share — devotions get forwarded, so make it one tap
  if (today) {
    const shareText = encodeURIComponent(
      `*${today.title}*\n${today.reference || ''}\n\n` +
      (today.scripture ? `"${today.scripture}"\n\n` : '') +
      (today.body ? today.body + '\n\n' : '') +
      `— WLBC Bethel, Omadino\n${location.origin}${location.pathname}`);
    tEl.insertAdjacentHTML('beforeend',
      `<div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap">
         <a class="btn" href="https://wa.me/?text=${shareText}" target="_blank" rel="noopener">Share on WhatsApp</a>
         <button class="btn dark" id="dev-copy">Copy text</button>
       </div>`);
    const cp = document.getElementById('dev-copy');
    if (cp) cp.onclick = async () => {
      try {
        await navigator.clipboard.writeText(decodeURIComponent(shareText).replace(/\*/g,''));
        cp.textContent = 'Copied!';
        setTimeout(() => cp.textContent = 'Copy text', 1800);
      } catch (e) { cp.textContent = 'Press & hold to copy'; }
    };
  }

  const rest = list.slice(1);
  const aEl = document.getElementById('dev-archive');
  aEl.innerHTML = rest.length ? rest.map(d=>`
    <div class="card reveal">
      <div class="who" style="color:var(--gold-deep)">${h.esc(d.reference||'')} ${d.devotion_date?'· '+h.fmtDate(d.devotion_date):''}</div>
      <h3 style="font-size:1.2rem;margin:4px 0 8px">${h.esc(d.title)}</h3>
      ${d.scripture?`<p style="font-style:italic;color:var(--ink);margin-bottom:8px">“${h.esc(d.scripture)}”</p>`:''}
      ${d.body?`<p class="muted" style="font-size:.92rem">${h.esc(d.body.length>160?d.body.slice(0,160)+'…':d.body)}</p>`:''}
    </div>`).join('') : '<p class="empty">More devotions will appear here as they\u2019re posted.</p>';
  window.WLBC.observeReveals();
})();
