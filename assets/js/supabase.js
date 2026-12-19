// Initialises the Supabase browser client from config.js.
// If not configured yet, WLBC.ready stays false and the site falls back
// to built-in sample content so you can still preview every page.
window.WLBC = { client: null, ready: false };

(function () {
  const c = window.WLBC_CONFIG || {};
  if (c.SUPABASE_URL && c.SUPABASE_ANON_KEY && window.supabase) {
    try {
      window.WLBC.client = window.supabase.createClient(c.SUPABASE_URL, c.SUPABASE_ANON_KEY);
      window.WLBC.ready = true;
    } catch (e) {
      console.warn('Supabase init failed:', e);
    }
  }
})();
