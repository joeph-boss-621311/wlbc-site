// Small shared helpers used across pages.
window.WLBC.h = {
  esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, m =>
      ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  },
  fmtDate(iso, withTime) {
    if (!iso) return '';
    const d = new Date(iso);
    const opts = { weekday:'short', day:'numeric', month:'short' };
    if (withTime) { opts.hour = '2-digit'; opts.minute = '2-digit'; }
    return d.toLocaleDateString('en-NG', opts);
  },
  DAYS: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  icon(key) {
    const p = {
      children:'<circle cx="12" cy="8" r="4"/><path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/>',
      star:'<path d="M12 2l2.5 5 5.5.8-4 3.9.9 5.5L12 20l-4.9 2.6.9-5.5-4-3.9 5.5-.8z"/>',
      bolt:'<path d="M13 2L3 14h7l-1 8 10-12h-7z"/>',
      heart:'<path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z"/>',
      shield:'<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>',
      music:'<path d="M9 18V5l12-2v13M9 9l12-2M6 21a3 3 0 100-6 3 3 0 000 6z"/>',
    }[key] || '<circle cx="12" cy="12" r="9"/>';
    return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFD98A" stroke-width="1.6">${p}</svg>`;
  },
  // Turns a YouTube/Vimeo/Facebook watch URL into its embeddable iframe URL.
  // Returns null if the URL doesn't match a known embeddable pattern (e.g. a direct .mp4 file).
  embedUrl(url) {
    if (!url) return null;
    try {
      const u = new URL(url);
      const host = u.hostname.replace(/^www\./, '');
      if (host === 'youtu.be') return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
      if (host === 'youtube.com' || host === 'm.youtube.com') {
        if (u.pathname === '/watch') return `https://www.youtube.com/embed/${u.searchParams.get('v')}`;
        if (u.pathname.startsWith('/live/')) return `https://www.youtube.com/embed/${u.pathname.split('/')[2]}`;
        if (u.pathname.startsWith('/embed/')) return url;
      }
      if (host === 'vimeo.com') return `https://player.vimeo.com/video/${u.pathname.slice(1)}`;
      if (host === 'player.vimeo.com') return url;
      if (host === 'facebook.com' || host === 'fb.watch') return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}`;
      return null;
    } catch { return null; }
  },
  // True if the URL points to a direct video file, playable in a <video> tag.
  isVideoFile(url) {
    return /\.(mp4|webm|ogg|mov|m3u8)(\?|#|$)/i.test(url || '');
  },
  // Renders a sermon's media_url as an actual playable/viewable element
  // (image, embedded video iframe, direct <video>, or a live badge + player),
  // instead of just a link out. Used by both the admin preview and the public
  // sermons page so they always render identically.
  mediaHTML(url, type, opts) {
    opts = opts || {};
    const h = window.WLBC.h;
    if (!url) return '';
    const maxH = opts.maxHeight || 320;
    const liveBadge = type === 'live'
      ? '<span style="position:absolute;top:10px;left:10px;z-index:2;background:#c0392b;color:#fff;font-size:.7rem;font-weight:700;padding:3px 10px;border-radius:999px;letter-spacing:.05em">&#9679; LIVE</span>'
      : '';
    if (type === 'image') {
      return `<div style="position:relative"><img src="${h.esc(url)}" alt="" style="width:100%;border-radius:10px;max-height:${maxH}px;object-fit:cover"></div>`;
    }
    const embed = h.embedUrl(url);
    if (embed) {
      return `<div style="position:relative;padding-top:56.25%;border-radius:10px;overflow:hidden;background:#000">
        ${liveBadge}
        <iframe src="${h.esc(embed)}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
      </div>`;
    }
    if (h.isVideoFile(url)) {
      return `<div style="position:relative">${liveBadge}<video src="${h.esc(url)}" controls style="width:100%;border-radius:10px;max-height:${maxH}px;background:#000"></video></div>`;
    }
    return `<a class="btn dark" href="${h.esc(url)}" target="_blank" rel="noopener">${type === 'live' ? 'Watch live' : 'Watch / Listen'}</a>`;
  },
};

// --- countdown badge: "Today", "Tomorrow", "In 5 days", "Next month" ---
window.WLBC.h.countdown = function (iso) {
  if (!iso) return '';
  const now = new Date(); const d = new Date(iso);
  const days = Math.ceil((d - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  if (days < 0)  return '';
  let label = '', cls = 'soon';
  if (days === 0)      { label = 'Today';  cls = 'now'; }
  else if (days === 1) { label = 'Tomorrow'; cls = 'now'; }
  else if (days <= 7)  { label = `In ${days} days`; cls = 'now'; }
  else if (days <= 31) { label = `In ${days} days`; }
  else if (days <= 62) { label = 'Next month'; }
  else return '';
  return `<span class="cd cd-${cls}">${label}</span>`;
};

// --- month-based badge for the recurring annual programmes ---
// month = 1-12. Returns a badge when that month is near or current.
window.WLBC.h.monthBadge = function (month) {
  const now = new Date();
  const cur = now.getMonth() + 1;
  const y = now.getFullYear();
  // days until the 1st of that month (this year, or next year if passed)
  let target = new Date(y, month - 1, 1);
  if (target < new Date(y, now.getMonth(), now.getDate())) target = new Date(y + 1, month - 1, 1);
  const days = Math.ceil((target - new Date(y, now.getMonth(), now.getDate())) / 86400000);
  if (cur === month) return '<span class="cd cd-now">Happening this month</span>';
  if (days <= 45)    return `<span class="cd cd-soon">Coming soon · in ${days} days</span>`;
  return '';
};
