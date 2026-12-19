// ============================================================
//  LIGHTBOX — makes images across the site tappable for a bigger view.
//  Works on images added later by JS too (event delegation).
//  Skips logos, icons and anything marked data-nozoom.
// ============================================================
(function () {
  const SKIP = ['.brand img', '.wa-float img', '[data-nozoom]', '.ev-thumb'];

  let box, imgEl, capEl, items = [], idx = 0;

  function build() {
    box = document.createElement('div');
    box.className = 'lb';
    box.innerHTML = `
      <button class="lb-close" aria-label="Close">&times;</button>
      <button class="lb-nav lb-prev" aria-label="Previous">&#8249;</button>
      <button class="lb-nav lb-next" aria-label="Next">&#8250;</button>
      <figure class="lb-fig">
        <img class="lb-img" alt="">
        <figcaption class="lb-cap"></figcaption>
      </figure>`;
    document.body.appendChild(box);
    imgEl = box.querySelector('.lb-img');
    capEl = box.querySelector('.lb-cap');

    box.querySelector('.lb-close').onclick = close;
    box.querySelector('.lb-prev').onclick = e => { e.stopPropagation(); step(-1); };
    box.querySelector('.lb-next').onclick = e => { e.stopPropagation(); step(1); };
    box.onclick = e => { if (e.target === box || e.target.classList.contains('lb-fig')) close(); };

    document.addEventListener('keydown', e => {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });

    // swipe on mobile
    let x0 = null;
    box.addEventListener('touchstart', e => { x0 = e.changedTouches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
      x0 = null;
    }, { passive: true });
  }

  function zoomable(img) {
    if (!img || img.tagName !== 'IMG') return false;
    if (SKIP.some(s => img.matches(s) || img.closest(s))) return false;
    if (img.closest('a') && !img.classList.contains('lb-allow')) return false; // don't hijack links
    if (img.naturalWidth && img.naturalWidth < 200) return false;              // skip tiny icons
    return true;
  }

  function collect(current) {
    const scope = current.closest('#gallery, .grid-3, .grid-2, section') || document;
    items = [...scope.querySelectorAll('img')].filter(zoomable);
    if (!items.length) items = [current];
    idx = Math.max(0, items.indexOf(current));
  }

  function show() {
    const im = items[idx];
    imgEl.src = im.currentSrc || im.src;
    imgEl.alt = im.alt || '';
    const cap = im.alt || im.closest('figure')?.querySelector('figcaption')?.textContent || '';
    capEl.textContent = cap;
    capEl.style.display = cap ? '' : 'none';
    const many = items.length > 1;
    box.querySelector('.lb-prev').style.display = many ? '' : 'none';
    box.querySelector('.lb-next').style.display = many ? '' : 'none';
  }

  function step(d) { if (items.length < 2) return; idx = (idx + d + items.length) % items.length; show(); }

  function open(img) {
    if (!box) build();
    collect(img);
    show();
    box.classList.add('open');
    document.body.classList.add('lb-lock');
  }
  function close() {
    box.classList.remove('open');
    document.body.classList.remove('lb-lock');
    setTimeout(() => { if (!box.classList.contains('open')) imgEl.src = ''; }, 300);
  }

  // delegated click — covers images rendered later by JS
  document.addEventListener('click', e => {
    const img = e.target.closest('img');
    if (!img || !zoomable(img)) return;
    e.preventDefault();
    open(img);
  });

  // visual affordance: mark zoomable images once loaded
  const mark = () => document.querySelectorAll('img').forEach(i => {
    if (zoomable(i)) i.classList.add('zoomable');
  });
  window.addEventListener('load', mark);
  setTimeout(mark, 1200);
  window.WLBC && (window.WLBC.markZoomable = mark);
})();
