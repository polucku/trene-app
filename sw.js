// Service worker aplikacji (krok 1, D11): aplikacja działa bez sieci.
// Wersja = skrót zbudowanego index.html (wstawia build.py). Nowa wersja instaluje się w tle i wchodzi
// dopiero przy następnym otwarciu aplikacji (po zamknięciu wszystkich jej okien): bez skipWaiting, bez przeładowania.
const VERSION = "17a82657a13f";
const APP_CACHE = "trene-app-" + VERSION, FONT_CACHE = "trene-fonts";
const SHELL = ["./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", (ev) => { ev.waitUntil(caches.open(APP_CACHE).then((c) => c.addAll(SHELL))); });
self.addEventListener("activate", (ev) => {
  ev.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("trene-app-") && k !== APP_CACHE).map((k) => caches.delete(k)))));
});
self.addEventListener("fetch", (ev) => {
  const req = ev.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // Aplikacja zawsze z pamięci tej wersji; sieć tylko dla plików spoza listy.
    if (req.mode === "navigate") { ev.respondWith(caches.open(APP_CACHE).then((c) => c.match("./index.html")).then((r) => r || fetch(req))); return; }
    ev.respondWith(caches.open(APP_CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((r) => r || fetch(req)));
    return;
  }
  // Czcionki Google: z pamięci, w tle odświeżane; bez sieci aplikacja działa z czcionką zapasową.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    ev.respondWith(caches.open(FONT_CACHE).then((c) => c.match(req).then((hit) => {
      const net = fetch(req).then((res) => { if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
