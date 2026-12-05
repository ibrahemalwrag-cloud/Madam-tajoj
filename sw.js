/* Madam Tajoj service worker. All paths are relative to this file, so it works from /Madam-tajoj/ on GitHub Pages.
   CACHE name carries a hash of every shipped file, so any change to the files makes a new cache and drops the old one. */
var VERSION = "2f575c586b";
var CACHE = "taju-" + VERSION;
var DATA_CACHE = "taju-prices";   // survives version bumps: last good prices.json
var PRECACHE = [
 "./",
 "data.js",
 "icons/apple-touch-icon.png",
 "icons/favicon-32.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "index.html",
 "logo.png",
 "logo_dark.png",
 "manifest.json",
 "photos/arab_0.jpg",
 "photos/bakhoor_0.jpg",
 "photos/bakhoor_1.jpg",
 "photos/bakhoor_2.jpg",
 "photos/bakhoor_3.jpg",
 "photos/bakhoor_4.jpg",
 "photos/bakhoor_5.jpg",
 "photos/bakhoor_6.jpg",
 "photos/baladi_0.jpg",
 "photos/baladi_1.jpg",
 "photos/baladi_2.jpg",
 "photos/baladi_3.jpg",
 "photos/baladi_4.jpg",
 "photos/mukh_0.jpg",
 "photos/mukh_1.jpg",
 "photos/mukh_2.jpg",
 "photos/mukh_3.jpg",
 "photos/mukh_4.jpg",
 "photos/mukh_5.jpg",
 "photos/mukh_6.jpg",
 "photos/mukh_7.jpg",
 "photos/nitsha_0.jpg",
 "photos/paris_0.jpg",
 "photos/paris_1.jpg",
 "photos/paste_0.jpg",
 "photos/paste_1.jpg",
 "photos/paste_2.jpg",
 "photos/paste_3.jpg",
 "photos/paste_4.jpg",
 "photos/paste_5.jpg",
 "photos/paste_6.jpg",
 "photos/paste_7.jpg",
 "photos/paste_8.jpg",
 "photos/special_0.jpg",
 "photos/special_1.jpg",
 "photos/special_2.jpg",
 "photos/special_3.jpg",
 "photos/special_4.jpg",
 "photos/taju_0.jpg",
 "photos/taju_1.jpg",
 "prices.json",
 "qr_fb.png",
 "qr_wa.png",
 "slides/o01.jpg",
 "slides/o02.jpg",
 "slides/o03.jpg",
 "slides/o04.jpg",
 "slides/s01.jpg",
 "slides/s02.jpg",
 "slides/s03.jpg",
 "slides/s04.jpg",
 "slides/s05.jpg",
 "slides/s06.jpg",
 "slides/s07.jpg",
 "slides/s08.jpg",
 "slides/s09.jpg",
 "slides/s10.jpg",
 "slides/s11.jpg",
 "slides/s12.jpg",
 "slides/s13.jpg",
 "slides/s14.jpg",
 "slides/s15.jpg"
];
var SCOPE = self.registration.scope;
var PRICES_KEY = SCOPE + "prices.json";

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(PRECACHE.map(function (u) {
        return c.add(new Request(u, { cache: "reload" })).catch(function () { /* one missing file must not block install */ });
      }));
    }).then(function () {
      // seed the prices cache with the shipped copy if there is none yet
      return caches.open(DATA_CACHE).then(function (d) {
        return d.match(PRICES_KEY).then(function (r) {
          if (!r) return fetch(PRICES_KEY, { cache: "reload" }).then(function (x) { if (x.ok) return d.put(PRICES_KEY, x); }).catch(function () {});
        });
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE && k !== DATA_CACHE && k.indexOf("taju-") === 0) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isPrices(url) { return /\/prices\.json$/.test(url.pathname); }

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  // prices.json (our own copy or the raw.githubusercontent.com one): network first, then last good copy
  if (isPrices(url)) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(DATA_CACHE).then(function (d) { d.put(PRICES_KEY, copy); }); }
        return res;
      }).catch(function () {
        return caches.open(DATA_CACHE).then(function (d) { return d.match(PRICES_KEY); }).then(function (r) {
          return r || new Response("{}", { status: 503, headers: { "Content-Type": "application/json" } });
        });
      })
    );
    return;
  }

  if (url.origin !== location.origin) return;   // everything else off-site (wa.me, facebook) goes straight to the network

  // page loads: serve the cached shell, refresh in the background
  if (req.mode === "navigate") {
    e.respondWith(
      caches.match("index.html", { ignoreSearch: true }).then(function (cached) {
        var net = fetch(req).then(function (res) {
          if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put("index.html", copy); }); }
          return res;
        }).catch(function () { return cached; });
        return cached || net;
      })
    );
    return;
  }

  // assets: cache first, fall back to network and remember it
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return res;
      });
    })
  );
});
