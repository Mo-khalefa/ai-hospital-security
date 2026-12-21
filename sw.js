const CACHE = "mkai-v38";
const QR = ["ENT-1","ENT-2","ENT-3","ENT-4","ENT-5","ENT-6","ER-1","ER-2","ER-3","ER-4","ER-5","ER-6","ICU-1","ICU-2","ICU-3","ICU-4","ICU-5","ICU-6","OR-1","OR-2","OR-3","OR-4","OR-5","OR-6","WARD-1","WARD-2","WARD-3","WARD-4","WARD-5","WARD-6","PHARM-1","PHARM-2","PHARM-3","PHARM-4","PHARM-5","PHARM-6","LAB-1","LAB-2","LAB-3","LAB-4","LAB-5","LAB-6","RAD-1","RAD-2","RAD-3","RAD-4","RAD-5","RAD-6","KITCHEN-1","KITCHEN-2","KITCHEN-3","KITCHEN-4","KITCHEN-5","KITCHEN-6","GAS-1","GAS-2","GAS-3","GAS-4","GAS-5","GAS-6","WASTE-1","WASTE-2","WASTE-3","WASTE-4","WASTE-5","WASTE-6","FIRE-1","FIRE-2","FIRE-3","FIRE-4","FIRE-5","FIRE-6","IT-1","IT-2","IT-3","IT-4","IT-5","IT-6","CYBER-1","CYBER-2","CYBER-3","CYBER-4","CYBER-5","CYBER-6"].map(function (c) { return "qr/" + c + ".svg"; });
const ASSETS = ["./", "index.html", "styles.css?v=38", "brand.js?v=38", "data.js?v=38", "app.js?v=38", "app2.js?v=38", "lock.js?v=38", "data-service.js?v=1", "jsqr.js?v=38", "favicon.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "manifest.webmanifest", "og.png"].concat(QR);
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
  if (url.origin === location.origin && url.pathname.indexOf("/download/") === -1) {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match("index.html");
        });
      })
    );
  } else if (/\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      });
    }));
  }
});
