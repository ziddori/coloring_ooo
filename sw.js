const CACHE = "coloring-owunwan-v18";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json?v=17",
  "./icon-192.png?v=16",
  "./icon-512.png?v=16",
  "./apple-touch-icon.png?v=16",
  "./assets/GowunDodum.woff",
  "./assets/swim-data.js?v=17",
  "./assets/run-data.js?v=16",
  "./assets/crossfit-data.js?v=18",
  "./assets/gym-data.js?v=16"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      Promise.all(
        ASSETS.map((url) =>
          fetch(new Request(url, { cache: "reload" })).then((res) => c.put(url, res))
        )
      )
    )
  );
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
      fetch(new Request(req, { cache: "no-store" }))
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
