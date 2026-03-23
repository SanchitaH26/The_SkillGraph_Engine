const CACHE_NAME = "skillgraph-v1";

// Files to cache for offline use
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/dashboard.html",
  "/people.html",
  "/graph.html",
  "/search.html",
  "/analyse.html",
  "/person.html",
  "/add-user.html",
  "/teambuilder.html",
  "/style.css",
  "/script.js",
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

// ── INSTALL: cache all static assets ──
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// ── ACTIVATE: clear old caches ──
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// ── FETCH: network-first for API, cache-first for static ──
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  // API calls — always go to network (your Neo4j data)
  if (
    url.pathname.startsWith("/people") ||
    url.pathname.startsWith("/person/") ||
    url.pathname.startsWith("/analyze/") ||
    url.pathname.startsWith("/search") ||
    url.pathname.startsWith("/graph") ||
    url.pathname.startsWith("/adduser") ||
    url.pathname.startsWith("/teambuilder")
  ) {
    event.respondWith(
      fetch(event.request).catch(() => {
        return new Response(
          JSON.stringify({ error: "You are offline. Please connect to the network." }),
          { headers: { "Content-Type": "application/json" } }
        );
      })
    );
    return;
  }

  // Static assets — cache first, fallback to network
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).then(response => {
        // Cache new static assets on the fly
        if (response.ok && event.request.method === "GET") {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});