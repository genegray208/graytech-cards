// ============================================================
//  Shared logic for the Gray Tech Co business cards.
//  Used by index.html (customer card) and admin.html (editor).
// ============================================================

const _supa = window.supabase.createClient(
  window.GTC_CONFIG.SUPABASE_URL,
  window.GTC_CONFIG.SUPABASE_ANON_KEY
);

const ICONS = {
  call:  '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  web:   '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  linkedin:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.34 18.34V9.9H5.67v8.44zM7 8.67a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1zm11.34 9.67v-4.63c0-2.48-1.32-3.63-3.09-3.63a2.67 2.67 0 0 0-2.42 1.33V9.9h-2.67v8.44h2.67v-4.46c0-1.18.22-2.31 1.67-2.31s1.45 1.34 1.45 2.39v4.38z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.5" y2="6.5"/></svg>',
  x:         '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.5 8.6L23 22h-6.8l-5.3-6.9L4.8 22H1.7l8-9.2L1 2h6.9l4.8 6.4zm-1.2 18h1.9L7.2 4H5.2z"/></svg>',
  facebook:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>'
};

// Load a card by slug: Supabase row if present, else the config fallback.
async function loadCard(slug) {
  const fallback = window.GTC_CONFIG.CARDS[slug] || window.GTC_CONFIG.CARDS.gene;
  try {
    const { data, error } = await _supa
      .from("business_card").select("data").eq("slug", slug).single();
    if (error || !data) return fallback;
    return Object.assign({}, fallback, data.data);   // merge over defaults
  } catch (e) {
    return fallback;
  }
}

// Render a card object into the standard card DOM (ids js-name, js-title, ...).
function renderCard(card, root) {
  root = root || document;
  const $ = (id) => root.querySelector("#" + id);

  $("js-name").textContent = card.name || "";
  $("js-title").textContent = card.title || "";
  $("js-company").textContent = card.company || "";
  $("js-tagline").textContent = card.tagline || "";
  if (document === root) document.title = (card.name || "") + " — " + (card.company || "");

  const chips = $("js-chips"); chips.innerHTML = "";
  (card.chips || []).forEach(c => {
    const s = document.createElement("span"); s.className = "chip"; s.textContent = c; chips.appendChild(s);
  });

  const actions = $("js-actions"); actions.innerHTML = "";
  const add = (href, icon, label) => {
    const a = document.createElement("a");
    a.className = "action"; a.href = href;
    a.innerHTML = ICONS[icon] + "<span>" + label + "</span>";
    actions.appendChild(a);
  };
  if (card.phone)   add("tel:" + card.phone.replace(/[^+\d]/g, ""), "call", "Call");
  if (card.email)   add("mailto:" + card.email, "email", "Email");
  if (card.website) add(card.website, "web", "Website");
  actions.style.gridTemplateColumns = "repeat(" + Math.max(actions.children.length, 1) + ", 1fr)";

  const socials = $("js-socials"); socials.innerHTML = "";
  Object.entries(card.socials || {}).forEach(([k, url]) => {
    if (!url) return;
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", k);
    a.innerHTML = ICONS[k] || ""; socials.appendChild(a);
  });

  $("js-footer").innerHTML =
    "© " + new Date().getFullYear() + " " + (card.company || "") +
    (card.website ? ' · <a href="' + card.website + '" target="_blank" rel="noopener">' +
      card.website.replace(/^https?:\/\//, "") + "</a>" : "");

  const save = $("js-save");
  if (save) {
    save.onclick = () => downloadVCard(card);
  }
}

function buildVCard(card) {
  const parts = (card.name || "").trim().split(/\s+/);
  const first = parts.shift() || "";
  const last = parts.join(" ");
  return [
    "BEGIN:VCARD", "VERSION:3.0",
    "N:" + last + ";" + first + ";;;",
    "FN:" + (card.name || ""),
    "ORG:" + (card.company || ""),
    card.title ? "TITLE:" + card.title : "",
    card.phone ? "TEL;TYPE=CELL:" + card.phone : "",
    card.email ? "EMAIL;TYPE=INTERNET:" + card.email : "",
    card.website ? "URL:" + card.website : "",
    card.socials && card.socials.linkedin ? "X-SOCIALPROFILE;TYPE=linkedin:" + card.socials.linkedin : "",
    card.tagline ? "NOTE:" + card.tagline : "",
    "END:VCARD"
  ].filter(Boolean).join("\r\n");
}

function downloadVCard(card) {
  const blob = new Blob([buildVCard(card)], { type: "text/vcard" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = (card.name || "contact").replace(/\s+/g, "_") + ".vcf";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Public URL of a card (for QR codes).
function cardUrl(slug) {
  const base = window.GTC_CONFIG.PUBLIC_BASE_URL ||
    (location.origin && location.origin !== "null"
      ? location.origin + location.pathname.replace(/admin\.html$/, "").replace(/[^/]*$/, "")
      : "");
  return base + "index.html?c=" + encodeURIComponent(slug);
}
