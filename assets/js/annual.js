// Renders the recurring annual programmes with live "coming soon" badges.
(function () {
  const el = document.getElementById('annual-programmes');
  if (!el) return;
  const h = window.WLBC.h;

  const PROGRAMMES = [
    { month: 8,  when: 'August',   name: 'Let God Arise',
      text: 'A month-long conference of prayer, the Word and the presence of God, with anointed guest ministers, hosted at the International Gospel Centre, Warri.' },
    { month: 11, when: 'November', name: 'Jubilee Word Festival',
      text: 'The flagship annual conference of the WLBC family — a season of the Word, worship and celebration that sets the theme for the year.' },
    { month: 12, when: 'December', name: 'Yadah Gospel Concert',
      text: "A night of worship and thanksgiving to close the year in God's presence." },
    { month: null, when: 'Annual', name: 'Daughters of Sarah Convention',
      text: 'A gathering of women for teaching, fellowship, prayer and empowerment.' },
    { month: null, when: 'Annual', name: 'Men-Alive Convention',
      text: 'Building and equipping the men of the house to lead their homes and communities well.' },
    { month: null, when: 'Seasonal', name: 'Crusades & outreaches',
      text: 'Reaching Omadino and beyond with the good news through evangelism, healing and community outreach.' },
  ];

  // sort so anything happening now / soon floats to the top
  const scored = PROGRAMMES.map(p => {
    const badge = p.month ? h.monthBadge(p.month) : '';
    const rank = badge.includes('cd-now') ? 0 : (badge ? 1 : 2);
    return { ...p, badge, rank };
  }).sort((a, b) => a.rank - b.rank);

  const html = scored.map(p => `
    <div class="card reveal${p.rank <= 1 ? ' card-featured' : ''}">
      ${p.badge}
      <div class="who" style="color:var(--gold-deep)">${h.esc(p.when)}</div>
      <h3 style="font-size:1.2rem">${h.esc(p.name)}</h3>
      <p>${h.esc(p.text)}</p>
    </div>`).join('');
  if (html.trim()) el.innerHTML = html;   // only overwrite the static fallback if we built something

  if (window.WLBC.observeReveals) window.WLBC.observeReveals();
})();
