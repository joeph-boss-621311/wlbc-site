// ============================================================
//  SHARED LAYOUT — injects the same header + footer into every page,
//  wires the mobile drawer, sticky nav, and scroll-reveal.
//  Each page only needs: <div id="site-header"></div> ... <div id="site-footer"></div>
// ============================================================
(function () {
  const NAV = [
    ['Home', 'index.html'],
    ['About', 'about.html'],
    ['Services', 'services.html'],
    ['Devotions', 'devotions.html'],
    ['Leadership', 'leadership.html'],
    ['Fellowships', 'fellowships.html'],
    ['Events', 'events.html'],
    ['Sermons', 'sermons.html'],
    ['Gallery', 'gallery.html'],
  ];
  const IC = {
    'index.html':'<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    'about.html':'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    'services.html':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'devotions.html':'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6"/>',
    'leadership.html':'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.5a6 6 0 0 1 3 5.5"/>',
    'fellowships.html':'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    'events.html':'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    'sermons.html':'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    'gallery.html':'<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.7"/><path d="m4 18 5-5 4 4 3-3 4 4"/>'
  };
  const ic = h => `<svg class="nav-ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[h] || ''}</svg>`;
  const here = location.pathname.split('/').pop() || 'index.html';

  const logo = 'assets/img/logo-sm.png';

  // ---------- HEADER ----------
  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.innerHTML = `
      <header id="top">
        <div class="wrap nav">
          <a class="brand" href="index.html" aria-label="WLBC Bethel home">
            <img class="mark" src="${logo}" alt="WLBC logo" width="38" height="38">
            <span class="txt"><b>WLBC Bethel</b><span>Omadino · Delta State</span></span>
          </a>
          <nav class="navlinks" id="navlinks" aria-label="Main menu">
            <div class="nav-head"><img src="${logo}" alt="" width="44" height="44"><div><b>WLBC Bethel</b><span>Omadino · Delta State</span></div></div>
            ${NAV.map(([l, h], i) => `<a href="${h}" style="--i:${i}"${h === here ? ' class="active" aria-current="page"' : ''}>${ic(h)}<span class="nav-t">${l}</span><i class="nav-go" aria-hidden="true">›</i></a>`).join('')}
            <a href="contact.html" class="btn">Plan your visit</a>
            <div class="nav-foot"><a href="services.html" class="nav-sun"><b>Join us this Sunday</b><span>See service times and directions ›</span></a>
              <div class="nav-soc"><a href="https://www.facebook.com/wlbcigc/" target="_blank" rel="noopener" aria-label="Facebook">Facebook</a><a href="https://www.instagram.com/wlbcigc/" target="_blank" rel="noopener" aria-label="Instagram">Instagram</a><a href="https://www.youtube.com/c/WordofLifeBibleChurchIGC" target="_blank" rel="noopener" aria-label="YouTube">YouTube</a></div></div>
          </nav>
          <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
      <div class="nav-backdrop" id="navBackdrop" hidden></div>`;

    const header = document.getElementById('top');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

    const toggle = document.getElementById('menuToggle');
    const links = document.getElementById('navlinks');
    const backdrop = document.getElementById('navBackdrop');
    const setMenu = (open) => {
      links.classList.toggle('open', open);
      toggle.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      backdrop.hidden = !open;
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open);
    };
    toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
    backdrop.addEventListener('click', () => setMenu(false));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenu(false); });
  }

  // ---------- FOOTER ----------
  const footEl = document.getElementById('site-footer');
  if (footEl) {
    footEl.innerHTML = `
      <footer>
        <div class="wrap">
          <div class="foot-grid">
            <div class="foot-brand">
              <a class="brand" href="index.html">
                <img class="mark" src="${logo}" alt="WLBC logo" width="38" height="38">
                <span class="txt"><b>WLBC Bethel</b><span>Omadino · Delta State</span></span>
              </a>
              <p>A Bible-believing family of the Word of Life Bible Church, taking the Word of God to Omadino and beyond.</p>
            </div>
            <div class="foot-col">
              <h5>Explore</h5>
              <a href="about.html">About</a>
              <a href="services.html">Service times</a>
              <a href="leadership.html">Leadership</a>
              <a href="fellowships.html">Fellowships</a>
              <a href="events.html">Events</a>
            </div>
            <div class="foot-col">
              <h5>Connect</h5>
              <a href="https://www.facebook.com/wlbcigc/" target="_blank" rel="noopener">Facebook</a>
              <a href="https://www.instagram.com/wlbcigc/" target="_blank" rel="noopener">Instagram</a>
              <a href="https://www.youtube.com/c/WordofLifeBibleChurchIGC" target="_blank" rel="noopener">YouTube</a>
              <a href="contact.html">Contact us</a>
            </div>
          </div>
          <div class="foot-bottom">
            <span>© <span id="yr"></span> Word of Life Bible Church — Bethel Branch, Omadino.</span>
            <span class="foot-confess">“Take My Word to the world.”</span>
          </div>
        </div>
      </footer>`;
    const yr = document.getElementById('yr');
    if (yr) yr.textContent = new Date().getFullYear();
  }

  // ---------- floating WhatsApp button ----------
  // Uses config.contacts[whatsappPrimary]. Falls back to legacy config.whatsapp.
  (function () {
    const cfg = window.WLBC_CONFIG || {};
    let num = '', who = '';
    if (Array.isArray(cfg.contacts) && cfg.contacts.length) {
      const c = cfg.contacts[cfg.whatsappPrimary || 0] || cfg.contacts[0];
      num = c.wa; who = c.name;
    } else if (cfg.whatsapp) { num = cfg.whatsapp; }
    if (!num) return;

    const a = document.createElement('a');
    a.href = 'https://wa.me/' + String(num).replace(/[^0-9]/g, '') +
      '?text=' + encodeURIComponent("Hello! I found the church website and I'd like to ask a question.");
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Chat with us on WhatsApp' + (who ? ' (' + who + ')' : ''));
    a.className = 'wa-float';
    a.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.1s-.7 1-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 01-2.4-1.5 9 9 0 01-1.6-2c-.2-.3 0-.5.1-.6l.5-.6.3-.5v-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4z"/><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1112 20.2z"/></svg>';
    document.body.appendChild(a);
  })();

  // ---------- scroll reveal ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  const observeReveals = () => document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
  window.WLBC.observeReveals = observeReveals;
  observeReveals();

  // ---------- 3D card tilt (mouse-driven, hover-capable pointers only) ----------
  const canTilt = window.matchMedia('(hover:hover) and (pointer:fine)').matches
    && !window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (canTilt) {
    let activeCard = null;
    const reset = (card) => { card.style.setProperty('--tiltX', '0deg'); card.style.setProperty('--tiltY', '0deg'); };
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest && e.target.closest('.card');
      if (card !== activeCard) { if (activeCard) reset(activeCard); activeCard = card; }
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--tiltX', ((0.5 - py) * 10).toFixed(2) + 'deg');
      card.style.setProperty('--tiltY', ((px - 0.5) * 10).toFixed(2) + 'deg');
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
      if (activeCard) { reset(activeCard); activeCard = null; }
    });
  }
})();
