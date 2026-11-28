const CACHE_NAME = "phad-app-v3";
const CORE_FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./assets/plane-01.jpg", "./assets/plane-02.jpg", "./assets/plane-03.jpg", "./assets/plane-04.jpg", "./assets/plane-05.jpg", "./assets/plane-06.jpg", "./assets/plane-07.jpg", "./assets/plane-08.jpg", "./assets/plane-09.jpg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match("./index.html"))));
});


