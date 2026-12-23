import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    // Lab 10: Workbox writes dist/sw.js and the manifest from this config.
    VitePWA({
      registerType: 'prompt', // a new version waits for the user's Reload (B4)
      manifest: {
        name: 'CampusEats: Mahallah Food Pre-order',
        short_name: 'CampusEats',
        description: 'Pre-order food from IIUM mahallah cafeterias.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: '#00685e',
        background_color: '#f7f8fa',
        icons: [
          { src: '/icons/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          // TODO 1: the maskable icon
          { src: '/icons/maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        shortcuts: [
          { name: 'My orders', short_name: 'Orders', url: '/orders' },
          // personal shortcut from Week 9 (digit 1: filter by category)
          { name: 'Kek Tapak Kuda', short_name: 'Kek Tapak Kuda', url: '/vendor/2418711-my-restaurant?cat=Kek%20Tapak%20Kuda' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/__\//],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'menu-images',
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
})