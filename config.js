// ============================================================
//  Gray Tech Co — Digital Business Cards: shared config
//  Safe to commit. The anon/publishable key is PUBLIC by design;
//  your data is protected by Row Level Security in Supabase.
//  NEVER put the service_role key in here.
// ============================================================
window.GTC_CONFIG = {
  SUPABASE_URL: "https://bicsykjntwcckaqbxdiv.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_Y4mVIl1kf7xvDHLJllNYGQ_wnAvEZcX",

  // Admin sign-in uses this fixed account behind the scenes, so the login
  // screen only asks for a password (no email to type).
  ADMIN_EMAIL: "admin@graytechco.com",

  // After you deploy to GitHub Pages, set this to the live folder URL,
  // e.g. "https://yourname.github.io/gray-tech-card/"
  // Leave "" to auto-detect from wherever the page is opened.
  PUBLIC_BASE_URL: "https://genegray208.github.io/graytech-cards/",

  // The cards in the system. Each "slug" is the ?c= value in the URL.
  // These are FALLBACK defaults — live values are loaded from Supabase.
  CARDS: {
    gene: {
      name:    "Gene Gray",
      title:   "Founder",
      company: "Gray Tech Co",
      tagline: "Websites & Local SEO for small businesses and trades — nationwide.",
      phone:   "+1 (202) 438-8705",
      email:   "hello@graytechco.com",
      website: "https://graytechco.com",
      chips:   ["Websites", "Local SEO", "Google Business Profile"],
      socials: { linkedin: "", instagram: "", x: "", facebook: "" }
    },
    kaila: {
      name:    "Kaila Gray",
      title:   "Co-Founder",
      company: "Gray Tech Co",
      tagline: "Websites & Local SEO for small businesses and trades — nationwide.",
      phone:   "",
      email:   "hello@graytechco.com",
      website: "https://graytechco.com",
      chips:   ["Websites", "Local SEO", "Google Business Profile"],
      socials: { linkedin: "", instagram: "", x: "", facebook: "" }
    }
  }
};
