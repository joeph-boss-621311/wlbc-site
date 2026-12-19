// Gallery: masonry layout with varied tile sizes + lightbox.
(function () {
  const el = document.getElementById('gallery');
  if (!el) return;
  const h = window.WLBC.h;

  // Built-in photos, shown when Supabase has none yet.
  const BUILTIN = [
    { image_url: 'assets/img/flyer-annual-thanksgiving-2026-12-13.jpg', caption: 'Annual Thanksgiving Service, Sun 13 Dec 2026' },
    { image_url: 'assets/img/flyer-bible-study-2026-12-02.jpg', caption: 'Bible Study, 2 Dec 2026' },
    { image_url: 'assets/img/photo-bethel-fellowship.jpg', caption: 'Fellowship at Bethel, Omadino' },
    { image_url: 'assets/img/flyer-super-sunday-2026-11-29.jpg', caption: 'Super Sunday Service, 29 Nov 2026' },
    { image_url: 'assets/img/flyer-bible-study-2026-11-25.jpg', caption: 'Bible Study, 25 Nov 2026' },
    { image_url: 'assets/img/flyer-super-sunday-2026-11-22.jpg', caption: 'Super Sunday Service, 22 Nov 2026' },
    { image_url: 'assets/img/church-building.jpg', caption: 'Our church building in Omadino' },
    { image_url: 'assets/img/pastors-couple.jpg',  caption: 'Pastor Tony and his wife' },
    { image_url: 'assets/img/pastor-tony.jpg',     caption: 'Pastor Tony ministering' },
    { image_url: 'assets/img/papa-ayo.jpg',        caption: 'Pastor Ayo Oritsejafor, Founder & General Overseer' },
  ];

  function render(items) {
    if (!items.length) return;   // leave the static fallback tiles in place
    // vary tile heights in a repeating rhythm so it reads as a real gallery
    const spans = ['t-tall', 't-short', 't-mid', 't-mid', 't-short', 't-tall'];
    el.innerHTML = items.map((g, i) => `
      <figure class="tile ${/flyer-|photo-|pastors-couple/.test(g.image_url) ? 't-flyer' : spans[i % spans.length]}">
        <img src="${h.esc(g.image_url)}" alt="${h.esc(g.caption || 'Church photo')}" loading="lazy">
        ${g.caption ? `<figcaption>${h.esc(g.caption)}</figcaption>` : ''}
      </figure>`).join('');
    if (window.WLBC.markZoomable) setTimeout(window.WLBC.markZoomable, 100);
  }

  (async function () {
    let items = BUILTIN;
    if (window.WLBC.ready) {
      const { data } = await window.WLBC.client.from('gallery').select('*').order('sort_order');
      if (data && data.length) items = data;
    }
    render(items);
  })();
})();
