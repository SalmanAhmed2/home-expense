import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    VitePWA({
      devOptions: {
        enabled: true,
        type: "module",
      },
      manifest: {
        name: "My PWA",
        short_name: "My PWA",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#000000",
        icons: [
          {
            src: "/vite.svg",
            sizes: "192x192",
            type: "image/svg",
          },
        ],
      },
      workbox: {
        // Enable offline support and precaching
        maximumFileSizeToCacheInBytes: 100000000,
        globPatterns: ["**/[^.]*"],
      },
      mode: "production",
    }),
  ],
});
