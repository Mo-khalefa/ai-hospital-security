const CACHE = "mkai-v2";
const QR = ["E1","E2","E3","E4","C1","C2","C3","C4","O1","O2","O3","O4","D1","D2","D3","D4","S1","S2","S3","S4","M1","M2","M3","M4","X1","X2","X3","X4"].map(function (c) { return "qr/" + c + ".svg"; });
const ASSETS = ["./", "index.html", "styles.css?v=2", "data.js?v=2", "app.js?v=2", "app2.js?v=2", "favicon.svg", "icon-192.png", "icon-512.png", "manifest.webmanifest", "og.png"].concat(QR);
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () { return caches.match("index.html"); });
    }));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () { return hit; });
    }));
  }
});
