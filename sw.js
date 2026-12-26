const CACHE = "mkai-v46";
const QR = ["ENT-1","ENT-2","ENT-3","ENT-4","ENT-5","ENT-6","ER-1","ER-2","ER-3","ER-4","ER-5","ER-6","ICU-1","ICU-2","ICU-3","ICU-4","ICU-5","ICU-6","OR-1","OR-2","OR-3","OR-4","OR-5","OR-6","WARD-1","WARD-2","WARD-3","WARD-4","WARD-5","WARD-6","PHARM-1","PHARM-2","PHARM-3","PHARM-4","PHARM-5","PHARM-6","LAB-1","LAB-2","LAB-3","LAB-4","LAB-5","LAB-6","RAD-1","RAD-2","RAD-3","RAD-4","RAD-5","RAD-6","KITCHEN-1","KITCHEN-2","KITCHEN-3","KITCHEN-4","KITCHEN-5","KITCHEN-6","GAS-1","GAS-2","GAS-3","GAS-4","GAS-5","GAS-6","WASTE-1","WASTE-2","WASTE-3","WASTE-4","WASTE-5","WASTE-6","FIRE-1","FIRE-2","FIRE-3","FIRE-4","FIRE-5","FIRE-6","IT-1","IT-2","IT-3","IT-4","IT-5","IT-6","CYBER-1","CYBER-2","CYBER-3","CYBER-4","CYBER-5","CYBER-6","QL-CYBER-1","QL-CYBER-2","QL-CYBER-3","QL-CYBER-4","QL-CYBER-5","QL-CYBER-6","QL-ENT-1","QL-ENT-2","QL-ENT-3","QL-ENT-4","QL-ENT-5","QL-ENT-6","QL-ER-1","QL-ER-2","QL-ER-3","QL-ER-4","QL-ER-5","QL-ER-6","QL-FIRE-1","QL-FIRE-2","QL-FIRE-3","QL-FIRE-4","QL-FIRE-5","QL-FIRE-6","QL-GAS-1","QL-GAS-2","QL-GAS-3","QL-GAS-4","QL-GAS-5","QL-GAS-6","QL-ICU-1","QL-ICU-2","QL-ICU-3","QL-ICU-4","QL-ICU-5","QL-ICU-6","QL-IT-1","QL-IT-2","QL-IT-3","QL-IT-4","QL-IT-5","QL-IT-6","QL-KITCHEN-1","QL-KITCHEN-2","QL-KITCHEN-3","QL-KITCHEN-4","QL-KITCHEN-5","QL-KITCHEN-6","QL-LAB-1","QL-LAB-2","QL-LAB-3","QL-LAB-4","QL-LAB-5","QL-LAB-6","QL-OR-1","QL-OR-2","QL-OR-3","QL-OR-4","QL-OR-5","QL-OR-6","QL-PHARM-1","QL-PHARM-2","QL-PHARM-3","QL-PHARM-4","QL-PHARM-5","QL-PHARM-6","QL-RAD-1","QL-RAD-2","QL-RAD-3","QL-RAD-4","QL-RAD-5","QL-RAD-6","QL-WARD-1","QL-WARD-2","QL-WARD-3","QL-WARD-4","QL-WARD-5","QL-WARD-6","QL-WASTE-1","QL-WASTE-2","QL-WASTE-3","QL-WASTE-4","QL-WASTE-5","QL-WASTE-6","IC-CYBER-1","IC-CYBER-2","IC-CYBER-3","IC-CYBER-4","IC-CYBER-5","IC-CYBER-6","IC-ENT-1","IC-ENT-2","IC-ENT-3","IC-ENT-4","IC-ENT-5","IC-ENT-6","IC-ER-1","IC-ER-2","IC-ER-3","IC-ER-4","IC-ER-5","IC-ER-6","IC-FIRE-1","IC-FIRE-2","IC-FIRE-3","IC-FIRE-4","IC-FIRE-5","IC-FIRE-6","IC-GAS-1","IC-GAS-2","IC-GAS-3","IC-GAS-4","IC-GAS-5","IC-GAS-6","IC-ICU-1","IC-ICU-2","IC-ICU-3","IC-ICU-4","IC-ICU-5","IC-ICU-6","IC-IT-1","IC-IT-2","IC-IT-3","IC-IT-4","IC-IT-5","IC-IT-6","IC-KITCHEN-1","IC-KITCHEN-2","IC-KITCHEN-3","IC-KITCHEN-4","IC-KITCHEN-5","IC-KITCHEN-6","IC-LAB-1","IC-LAB-2","IC-LAB-3","IC-LAB-4","IC-LAB-5","IC-LAB-6","IC-OR-1","IC-OR-2","IC-OR-3","IC-OR-4","IC-OR-5","IC-OR-6","IC-PHARM-1","IC-PHARM-2","IC-PHARM-3","IC-PHARM-4","IC-PHARM-5","IC-PHARM-6","IC-RAD-1","IC-RAD-2","IC-RAD-3","IC-RAD-4","IC-RAD-5","IC-RAD-6","IC-WARD-1","IC-WARD-2","IC-WARD-3","IC-WARD-4","IC-WARD-5","IC-WARD-6","IC-WASTE-1","IC-WASTE-2","IC-WASTE-3","IC-WASTE-4","IC-WASTE-5","IC-WASTE-6"].map(function (c) { return "qr/" + c + ".svg"; });
const ASSETS = ["./", "index.html", "styles.css?v=45", "brand.js?v=45", "data.js?v=45", "app.js?v=45", "app2.js?v=45", "capa.js?v=45", "config.js?v=45", "lock.js?v=45", "data-service.js?v=1", "jsqr.js?v=45", "qrcode.js?v=45", "edu-data.js?v=45", "edu.js?v=45", "net.js?v=45", "polish.js?v=45", "favicon.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "manifest.webmanifest", "og.png","qr-print-all.html"].concat(QR);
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
