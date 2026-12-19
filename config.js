// ============================================================
//  WLBC BETHEL — CONFIG
//  The publishable key is SAFE to expose in the browser — Row-Level
//  Security in the database is what protects your data.
// ============================================================
window.WLBC_CONFIG = {
  SUPABASE_URL: 'https://qdhlbtwgnnqhmirqxjvt.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_aoCBwndXIxTdf6bp3pAZzw_pEW19Wng',

  // ---- Branch contacts ----
  // 'wa' = WhatsApp number: country code + number, digits only, no plus sign.
  // 'tel' = what visitors see and tap to call.
  contacts: [
    { name: 'Edwin',        role: 'Enquiries & visitor care', wa: '2349169186418', tel: '0916 918 6418' },
    { name: 'Pastor Tony',  role: 'Resident Pastor · prayer & pastoral care', wa: '2348028962696', tel: '0802 896 2696' },
    { name: 'Church admin', role: 'Website & general admin',   wa: '2349159234190', tel: '0915 923 4190' },
  ],

  // Which contact the floating WhatsApp button uses (index from the list above).
  // 0 = Edwin, 1 = Pastor Tony, 2 = Church admin.
  whatsappPrimary: 0,

  email: '',   // add a church email here if you get one

  // ---- Map ----
  // Right now this centres on Omadino. Once the church has its own
  // Google Maps pin (see below), replace lat/lng with the exact spot —
  // or paste the full embed URL from Google into 'embedUrl'.
  map: {
    lat: 5.630949,
    lng: 5.647199,
    zoom: 17,
    mapType: 'hybrid',   // 'roadmap' | 'satellite' | 'hybrid'  (hybrid = satellite + street labels)
    label: 'Word of Life Bible Church, Bethel Branch — Omadino',
    query: 'Word of Life Bible Church - Bethel Branch',   // exact Google Maps listing name; overrides lat/lng for the pin
    embedUrl: '',        // optional: paste Google's "Embed a map" src here to override the above
  },
};
