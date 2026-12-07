// IELA offline support: network first (always the latest when online), saved copy when offline.
const C = "iela-v230";
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then((c) => c.addAll(["./", "index.html", "guide.html", "IELA_narration.json", "manifest.webmanifest", "version.json"])).catch(() => {}));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || /\.mp4(\?|$)/.test(r.url) || r.headers.has("range")) return;
  e.respondWith(
    fetch(r).then((res) => { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)).catch(() => {}); return res; })
      .catch(() => caches.match(r).then((m) => m || caches.match("index.html")))
  );
});
