/* HarvestPool service worker: app works offline after the first visit; live data always comes from the network. */
const CACHE = "hp-v3";
const SHELL = ["./", "index.html", "app.js", "config.js", "legal-config.js", "privacy.html", "paia.html", "terms.html", "legal.js", "manifest.webmanifest", "icons/icon-192.png", "i18n/zu.json", "i18n/af.json", "i18n/st.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/api/")) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
