import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Relatieve paden zodat de app ook werkt onder een subpad (bv. GitHub Pages project-URL).
  base: './',
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png'],
      manifest: {
        name: 'Jona Fit',
        short_name: 'Jona Fit',
        description: 'Gewicht, stappen, training en progressiefoto’s — lokaal op je toestel.',
        lang: 'nl',
        dir: 'ltr',
        theme_color: '#101418',
        background_color: '#101418',
        display: 'standalone',
        orientation: 'portrait',
        start_url: './',
        scope: './',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // App-shell + lokale fonts offline cachen. Externe video's blijven network-only.
        globPatterns: ['**/*.{js,css,html,woff2,png,svg}'],
        navigateFallback: 'index.html',
        // TODO (optimalisatie): Material Symbols-font subsetten tot gebruikte iconen (~3,4 MB nu).
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
      },
    }),
  ],
});
