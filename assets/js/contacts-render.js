// Renders the branch contact cards from config.js so numbers live in ONE place.
(function () {
  const el = document.getElementById('branch-contacts');
  if (!el) return;
  const cfg = window.WLBC_CONFIG || {};
  const list = Array.isArray(cfg.contacts) ? cfg.contacts : [];
  const esc = window.WLBC.h.esc;
  if (!list.length) { el.innerHTML = '<p class="note">Contact details coming soon.</p>'; return; }

  el.innerHTML = list.map(c => `
    <div class="card reveal">
      <h3 style="font-size:1.15rem">${esc(c.name)}</h3>
      <div class="who" style="color:var(--gold-deep)">${esc(c.role || '')}</div>
      <p class="muted" style="margin-top:10px"><a href="tel:+${esc(c.wa)}">${esc(c.tel || '')}</a></p>
      <a class="btn" style="margin-top:12px" target="_blank" rel="noopener"
         href="https://wa.me/${esc(c.wa)}?text=${encodeURIComponent('Hello! I found the church website and I\'d like to ask a question.')}">
         Chat on WhatsApp</a>
    </div>`).join('');
  if (window.WLBC.observeReveals) window.WLBC.observeReveals();
})();
