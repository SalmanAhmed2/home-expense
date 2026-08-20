import { precacheAndRoute } from "workbox-precaching";
import { ExpirationPlugin } from "workbox-expiration";
import { StaleWhileRevalidate } from "workbox-strategies";
import { createHandlerBoundToURL, registerRoute } from "workbox-routing";
import { NetworkFirst } from "workbox-strategies";

precacheAndRoute(self.__WB_MANIFEST);

// Caching assets
registerRoute(
  ({ request }) => request.destination === "image",
  new NetworkFirst()
);

// Handle dynamic routes
const handler = createHandlerBoundToURL(process.env.PUBLIC_URL + "/index.html");
const navigationRoute = new NavigationRoute(handler);
registerRoute(navigationRoute);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("my-cache").then((cache) => {
      return cache.addAll([
        "/",
        "/index.html",
        "/styles.css",
        "/main.tsx",
        "/@vite/client",
        "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=1dc2ac8c",
        "/node_modules/.vite/deps/react.js?v=1dc2ac8c",
        "/node_modules/.vite/deps/react-dom_client.js?v=1dc2ac8c",
        "/src/App.tsx",
        "/src/index.tsx",
        "/src/index.css",
        "/summit-logo.png",
        "/symmetry-logo.png",
        "/surveit-logo.png",
        "/thankyou.svg",
        "/assets/index-c5d2a557.js",
        "/assets/index-ff159c27.css",
        "/registerSW.js",
        // "/models/ssd_mobilenetv1_model-shard2",
        // "/models/ssd_mobilenetv1_model-weights_manifest.json",
        // "/manifest.webmanifest",
        // "/models/face_landmark_68_model-weights_manifest.json",
        // "/models/face_landmark_68_model-shard1",
        // "/models/age_gender_model-weights_manifest.json",
        // "/models/age_gender_model-shard1",
        "/tiny_yolov2_model-weights_manifest.json",
        // Add other assets you want to precache
      ]);
    })
  );
});
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

self.addEventListener("fetch", (event) => {
  // if (event.request.url.startsWith("https://api.example.com")) {
  event.respondWith(
    caches.open("api-cache").then((cache) => {
      return fetch(event.request)
        .then((response) => {
          cache.put(event.request, response.clone()); // Update cache
          return response;
        })
        .catch((error) => {
          return cache.match(event.request); // Serve from cache if fetch fails
        });
    })
  );
  // }
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== "my-cache" && cacheName !== "api-cache") {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
registerRoute(
  // Add in any other file extensions or routing criteria as needed.
  ({ url }) =>
    url.origin === self.location.origin && url.pathname.endsWith(".png"), // Customize this strategy as needed, e.g., by changing to CacheFirst.
  new StaleWhileRevalidate({
    cacheName: "images",
    plugins: [
      // Ensure that once this runtime cache reaches a maximum size the
      // least-recently used images are removed.
      new ExpirationPlugin({ maxEntries: 50 }),
    ],
  })
);
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
registerRoute(
  new RegExp("/models/.*"),
  new StaleWhileRevalidate({
    cacheName: "my-cache",
  })
);

// Cache any other requests to external APIs
registerRoute(
  ({ url }) => url.origin !== self.location.origin,
  new StaleWhileRevalidate({
    cacheName: "external-apis",
  })
);
