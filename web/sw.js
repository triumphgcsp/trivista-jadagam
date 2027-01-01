// Offline support: the page itself is fetched fresh when online (falls back to the cached copy
// offline); every other file is served from the cache and refreshed in the background.
const CACHE = "trivista-v20270101b";
const CORE = ["./", "index.html", "styles.css", "app.js", "lang-extra.js", "keyboard.js", "local-api.js", "engine.js", "varga-text.js", "ask-ui.js",
  "pdf.js", "palan-ui.js", "tools-ui.js", "bhakti-ui.js", "books-ui.js", "shiva-ui.js", "perumal-ui.js", "murugan-ui.js", "navagraha-ui.js", "yoga-ui.js", "data/tables.json", "fonts/fonts.css", "vendor/swisseph/src/swisseph.js", "vendor/swisseph/wasm/swisseph.js",
  "vendor/swisseph/wasm/swisseph.wasm", "vendor/swisseph/wasm/swisseph.data", "brand/favicon.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(req, c)); return r; })
      .catch(() => caches.match(req).then((r) => r || caches.match("./"))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req);
    const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; })
      .catch(() => hit || c.match(req, { ignoreSearch: true }));
    return hit || net;
  }));
});
