// Po każdej zmianie plików aplikacji podnieś numer wersji.
const CACHE = "intymnik-v51";
const FILES = ["./", "index.html", "style.css", "compare.js", "extra.js", "scenarios.js", "health.js", "dares.js", "games.js", "hold.js", "talk.js", "near.js", "swipe.js", "app.js", "positions.js", "details.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("intymnik-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method === "GET") e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
