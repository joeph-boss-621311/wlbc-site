// Renders the location map from config.map — no Google API key needed.
(function () {
  const el = document.getElementById('church-map');
  if (!el) return;
  const m = (window.WLBC_CONFIG || {}).map;
  if (!m) { el.style.display = 'none'; return; }

  // Google embed map types: m = roadmap, k = satellite, h = hybrid, p = terrain.
  // Hybrid is best for rural areas — you can see the actual building AND street names.
  const T = { roadmap: 'm', satellite: 'k', hybrid: 'h', terrain: 'p' };
  const t = T[m.mapType] || 'h';

  const place = m.query ? encodeURIComponent(m.query) : `${m.lat},${m.lng}`;
  const bias = m.query ? `&ll=${m.lat},${m.lng}` : '';

  const src = m.embedUrl
    ? m.embedUrl
    : `https://maps.google.com/maps?q=${place}${bias}&z=${m.zoom || 17}&t=${t}&output=embed`;

  const dir = `https://www.google.com/maps/dir/?api=1&destination=${place}`;
  const view = `https://www.google.com/maps/search/?api=1&query=${place}`;

  el.innerHTML = `
    <div class="map-frame">
      <iframe src="${src}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        title="Map showing ${m.label || 'our location'}" allowfullscreen></iframe>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
      <a class="btn" href="${dir}" target="_blank" rel="noopener">Get directions</a>
      <a class="btn dark" href="${view}" target="_blank" rel="noopener">Open in Google Maps</a>
    </div>
    <p class="note" style="margin-top:12px">Tip: tap <strong>Get directions</strong> for turn-by-turn navigation straight to the church gate.</p>`;
})();
