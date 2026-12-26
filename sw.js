/* Hors connexion : réseau d'abord, copie gardée en secours. */
var CACHE = 'ctslv-1';
var FICHIERS = ["./", "index.html", "disciplines.html", "installations.html", "actualites.html", "nous-trouver.html", "mentions-legales.html", "accessibilite.html", "a-propos.html", "plan-du-site.html", "css/site.css", "fonts/luciole-regular.woff2", "fonts/luciole-bold.woff2", "js/affichage.js", "js/appli.js", "js/audience.js", "js/partager.js", "img/apple-touch-icon.png", "img/arbalete-field-bleu.webp", "img/arbalete-field-rouge.webp", "img/arbalete-field-vert.webp", "img/arbalete-field.webp", "img/arbalete-lbg.webp", "img/arbalete-match-10m.webp", "img/blason-village.webp", "img/carabine-air-10m.webp", "img/casquettes-arbalete-field.webp", "img/ctslv-logo.png", "img/ecole-de-tir.webp", "img/favicon.png", "img/icone-192.png", "img/icone-512.png", "img/logo.webp", "img/pirineos-field.webp", "img/pistolet-air-10m.webp", "img/pistolet-vitesse-air-10m.webp", "img/plan-acces.webp", "img/pratique-ete.webp", "img/pratique-hiver.webp", "img/silhouettes-air.webp"];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FICHIERS); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (l) { return Promise.all(l.filter(function (n) { return n.indexOf('ctslv-') === 0 && n !== CACHE; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var copie = r.clone(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(e.request, copie); })); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()); }); }));
});
