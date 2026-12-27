// FixIt offline shell. Caches the app's own files only; AI calls and other hosts always go to the network.
const CACHE = "fixit-v4";
const ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icon.svg",
  "vendor/lucide.min.js",
  "vendor/geist/fonts.css",
  "vendor/geist/Geist-Variable.woff2",
  "vendor/geist/GeistMono-Variable.woff2",
  "img/kitchen-faucet.jpg",
  "img/bath-tile.jpg",
  "img/gfci.jpg",
  "img/garage-spring.jpg",
  "img/door-hinge.jpg",
  "img/drywall.jpg",
  "img/bath-faucet.jpg",
  "credits.html",
];
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          const c = r.clone();
          caches.open(CACHE).then((x) => x.put("index.html", c));
          return r;
        })
        .catch(() => caches.match("index.html")),
    );
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
