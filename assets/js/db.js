// ============================================================
//  DATA LAYER
//  Every function returns live Supabase data when connected, or
//  built-in sample data when not — so the site always looks complete.
// ============================================================
(function () {
  const DB = {};
  const sb = () => window.WLBC.client;
  const live = () => window.WLBC.ready;

  // ---------- FALLBACK SAMPLE DATA (mirrors the seeded schema) ----------
  const SAMPLE = {
    settings: {
      theme_of_year: 'God Made Man and Gave Him Dominion',
      theme_scripture: 'Genesis 1:26',
      welcome_message: "Whether this is your first time or you've walked with God for years, there is a place for you here at Bethel. Come and grow with us.",
      pastor_name: 'Pastor Anthony Mejebi (Pastor Tony)',
      sunday_time: 'Sunday School 7:30 AM · Worship 8:30 AM',
      address: 'Omadino, Warri South, Delta State, Nigeria',
      facebook: 'https://www.facebook.com/wlbcigc/',
      instagram: 'https://www.instagram.com/wlbcigc/',
      youtube: 'https://www.youtube.com/c/WordofLifeBibleChurchIGC',
      live_url: 'https://www.ayo-oritsejafor.org/live.php',
    },
    weekly: [
      { name:'Sunday School', day_of_week:0, start_time:'7:30 AM', end_time:'8:30 AM' },
      { name:'Sunday Worship Service', day_of_week:0, start_time:'8:30 AM', end_time:null },
      { name:'Bible Study', day_of_week:3, start_time:'4:30 PM', end_time:'6:00 PM' },
      { name:'Choir Rehearsal', day_of_week:4, start_time:'6:00 PM', end_time:null },
      { name:'Morning Prayer', day_of_week:5, start_time:'5:30 AM', end_time:'6:00 AM' },
      { name:'Revival Service', day_of_week:5, start_time:'4:30 PM', end_time:'6:00 PM' },
      { name:'Evangelism', day_of_week:6, start_time:'To be confirmed', end_time:null },
    ],
    announcements: [
      { id:'s1', title:'Welcome to WLBC Bethel', body:'We are glad you are here. Join us this Sunday!', is_pinned:true },
      { id:'s2', title:'Sunday Breakfast', body:'Bread and tea served every Sunday, 8:00–9:00 AM. All are welcome.', is_pinned:true },
    ],
    events: [],
    fellowships: [
      { name:'Children (CEM)', who:'Children Evangelical Ministry', description:'Our Children Evangelical Ministry gives the youngest members a safe, lively place to meet Jesus — with songs, stories and Bible teaching pitched just for them, plus child evangelism that plants faith early.', icon:'children' },
      { name:'Teens (ATCF)', who:'Action Teens for Christ', description:'A bold fellowship for teenagers, discipling them in a godly, Spirit-filled lifestyle and helping them stand strong in their faith (1 Timothy 4:12) through the pressures of school and growing up.', icon:'star' },
      { name:'Youth', who:'Singles · 20–35 yrs', description:'For young singles finding their feet in life and faith. Beyond worship, the youth arm runs seminars, skill-building, career and business development, and outreach — equipping this generation to lead and serve.', icon:'bolt' },
      { name:'Daughters of Sarah', who:"Women's Fellowship · 25+", description:'The women of the house growing together in grace, prayer and purpose — Proverbs 31 women who build their homes, disciple one another, and serve the wider community with love.', icon:'heart' },
      { name:'Men-Alive', who:"Men's Fellowship · 30+", description:'Raising godly men to be better husbands, fathers and leaders. A place for accountability, brotherhood and equipping men to stand strong in their homes, work and faith.', icon:'shield' },
      { name:'Choir & Worship', who:'Music Ministry', description:"The worship and music ministry that leads the house into God's presence each service. Practice holds every Thursday evening — new voices and instrumentalists are always welcome.", icon:'music' },
    ],
    sermons: [],
    devotions: [
      { id:'d1', title:'Walking in Dominion', reference:'Genesis 1:28',
        scripture:'God blessed them and said, "Be fruitful and increase in number; fill the earth and subdue it."',
        body:'From the beginning, God made you to reign — not to be ruled by circumstances, fear or lack. Dominion is not arrogance; it is walking in the authority a loving Father has already given you. Today, take your place, steward what is in your hands, and remember the same God who spoke the world into being lives in you.',
        devotion_date: new Date().toISOString().slice(0,10) },
    ],
  };

  // ---------- READS ----------
  DB.getSettings = async function () {
    if (!live()) return SAMPLE.settings;
    const { data } = await sb().from('site_settings').select('key, value');
    const out = {};
    (data || []).forEach(r => { out[r.key] = typeof r.value === 'string' ? r.value : (r.value ?? ''); });
    return Object.keys(out).length ? out : SAMPLE.settings;
  };

  DB.getWeekly = async function () {
    if (!live()) return SAMPLE.weekly;
    const { data } = await sb().from('weekly_activities').select('*').order('sort_order');
    return (data && data.length) ? data : SAMPLE.weekly;
  };

  DB.getAnnouncements = async function () {
    if (!live()) return SAMPLE.announcements;
    const { data } = await sb().from('announcements').select('*')
      .order('is_pinned', { ascending: false }).order('publish_at', { ascending: false });
    return data || [];
  };


  // Events now live in the database (added through the admin page or by the web team).
  const EXTRA_EVENTS = [];
  DB.getEvents = async function (upcomingOnly) {
    let list;
    if (!live()) list = SAMPLE.events.slice();
    else {
      let q = sb().from('events').select('*');
      if (upcomingOnly) q = q.gte('starts_at', new Date().toISOString()).order('starts_at', { ascending: true });
      else q = q.order('starts_at', { ascending: false });
      const { data } = await q; list = data || [];
    }
    const have = new Set(list.map(e => e.slug));
    const now = Date.now();
    EXTRA_EVENTS.forEach(e => { if (!have.has(e.slug) && (!upcomingOnly || new Date(e.starts_at).getTime() >= now)) list.push(e); });
    return list.sort((a, b) => upcomingOnly ? new Date(a.starts_at) - new Date(b.starts_at) : new Date(b.starts_at) - new Date(a.starts_at));
  };

  DB.getEventBySlug = async function (slug) {
    const x = EXTRA_EVENTS.find(e => e.slug === slug);
    if (!live()) return x || null;
    const { data } = await sb().from('events').select('*').eq('slug', slug).maybeSingle();
    return data || x || null;
  };

  DB.getFellowships = async function () {
    if (!live()) return SAMPLE.fellowships;
    const { data } = await sb().from('fellowships').select('*').order('sort_order');
    return (data && data.length) ? data : SAMPLE.fellowships;
  };

  DB.getSermons = async function () {
    if (!live()) return SAMPLE.sermons;
    const { data } = await sb().from('sermons').select('*').order('preached_on', { ascending: false });
    return data || [];
  };

  DB.getDevotions = async function (limit) {
    if (!live()) return SAMPLE.devotions;
    let q = sb().from('devotions').select('*').order('devotion_date', { ascending: false });
    if (limit) q = q.limit(limit);
    const { data } = await q;
    return data || [];
  };

  DB.getTodayDevotion = async function () {
    const list = await DB.getDevotions(1);
    return list[0] || null;
  };

  DB.submitMessage = async function (type, name, email, body) {
    if (!live()) return { ok:false, offline:true };
    const { error } = await sb().from('messages').insert({ type, name, email, body });
    return { ok: !error, error };
  };

  window.WLBC.db = DB;
})();
