const CACHE = "coloring-owunwan-v10";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json?v=8",
  "./icon-192.png?v=8",
  "./icon-512.png?v=8",
  "./apple-touch-icon.png?v=8",
  "./assets/GowunDodum.woff",
  "./assets/swim-data.js",
  "./assets/run-data.js",
  "./assets/crossfit-data.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const req = e.request;
  const isDoc = req.mode === "navigate" || req.destination === "document" || req.url.endsWith("/") || req.url.endsWith("index.html");
  if (isDoc) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((cached) => cached || fetch(req))
  );
});
