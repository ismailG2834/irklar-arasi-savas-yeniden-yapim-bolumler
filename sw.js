
/*
 * ISMG YAPIM - IRKLAR ARASI SAVAS
 * Progressive Web App - Service Worker
 * Version: 1.0.0
 */

"use strict";

const CACHE_NAME = "ismg-irk-pwa-v1.0.0";
const CACHE_PREFIX = "ismg-irk-pwa-";

const APP_SCOPE = new URL(self.registration.scope);
const INDEX_URL = new URL("./index.html", APP_SCOPE).href;

/*
 * GitHub ana klasöründeki zorunlu uygulama dosyalari.
 * Bunlardan biri bulunamazsa kurulum tamamlanmaz.
 */

const REQUIRED_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png"
];

/*
 * Bunlar istege bagli gorsel dosyalari.
 * Eksik olmaları uygulamanın kurulmasını engellemez.
 */

const OPTIONAL_FILES = [
  "./interracial-war-logo.png",
  "./ismg-production-logo.png",
  "./episode-1.png",
  "./episode-2.png",
  "./episode-3.png",
  "./season-1.png",
  "./Season-1.png"
];

/* 1. INSTALL */

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    const requests = REQUIRED_FILES.map((path) =>
      new Request(
        new URL(path, APP_SCOPE).href,
        { cache: "reload" }
      )
    );

    await cache.addAll(requests);

    await Promise.all(
      OPTIONAL_FILES.map(async (path) => {
        try {
          const url = new URL(path, APP_SCOPE).href;
          const response = await fetch(url, {
            cache: "reload"
          });

          if (response.ok) {
            await cache.put(url, response.clone());
          }
        } catch (error) {
          console.info(
            "Optional asset could not be cached:",
            path
          );
        }
      })
    );

    console.info("ISMG PWA installed:", CACHE_NAME);

  })());

  /*
   * skipWaiting burada bilerek kullanılmıyor.
   * Kullanıcı güncellemeyi onaylayınca etkinleşecek.
   */
});


/* 2. ACTIVATE */

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();

    await Promise.all(
      cacheNames.map((name) => {
        if (
          name.startsWith(CACHE_PREFIX) &&
          name !== CACHE_NAME
        ) {
          return caches.delete(name);
        }

        return Promise.resolve(false);
      })
    );

    await self.clients.claim();

    console.info("ISMG PWA activated:", CACHE_NAME);

  })());
});


/* 3. UPDATE MESSAGE */

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});


/* 4. FETCH AND OFFLINE CACHE */

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") {
    return;
  }

  /*
   * MP3 ve diger medya Range isteklerine karışma.
   * Tarayıcının doğal medya oynatmasını koru.
   */

  if (request.headers.has("range")) {
    return;
  }

  const requestURL = new URL(request.url);

  if (requestURL.origin !== self.location.origin) {
    return;
  }

  if (!requestURL.href.startsWith(APP_SCOPE.href)) {
    return;
  }

  /*
   * Sayfa navigasyonlarında önce ağdan güncel sürüm,
   * internet yoksa önbellekteki ana sayfa.
   */

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const response = await fetch(
          new Request(request, {
            cache: "no-cache"
          })
        );

        if (response && response.ok) {
          await cache.put(
            request,
            response.clone()
          );
        }

        return response;

      } catch (error) {
        const cachedPage = await cache.match(request);

        if (cachedPage) {
          return cachedPage;
        }

        const cachedIndex = await cache.match(INDEX_URL);

        if (cachedIndex) {
          return cachedIndex;
        }

        return new Response(
          "Internet bağlantısı bulunamadı. Bu sayfa çevrimdışı kullanıma hazır değil.",
          {
            status: 503,
            headers: {
              "Content-Type": "text/plain; charset=utf-8"
            }
          }
        );
      }
    })());

    return;
  }


  /*
   * Yerel görsellerde önbellek öncelikli.
   */

  if (
    /\.(png|jpe?g|webp|svg|ico)$/i.test(
      requestURL.pathname
    )
  ) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);

      if (cached) {
        return cached;
      }

      try {
        const response = await fetch(request);

        if (response && response.ok) {
          await cache.put(
            request,
            response.clone()
          );
        }

        return response;

      } catch (error) {
        return new Response(
          "Görsel çevrimdışı kullanıma hazır değil.",
          {
            status: 503,
            headers: {
              "Content-Type": "text/plain; charset=utf-8"
            }
          }
        );
      }
    })());
  }
});
