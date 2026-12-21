import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import type { Connect, Plugin } from 'vite'

// Serve static directory indexes just as GitHub Pages does.
function staticPages(): Plugin {
  const rewrite =
    (base: string): Connect.NextHandleFunction =>
    (req, res, next) => {
      const [path, query = ''] = (req.url ?? '').split('?')
      for (const name of ['features', 'fal']) {
        const route = base + name
        const suffix = query ? `?${query}` : ''
        if (path === route) {
          res.statusCode = 301
          res.setHeader('Location', route + '/' + suffix)
          return res.end()
        }
        if (path === route + '/') req.url = route + '/index.html' + suffix
      }
      next()
    }
  return {
    name: 'daftar-static-pages',
    configureServer: (server) => void server.middlewares.use(rewrite(server.config.base)),
    configurePreviewServer: (server) => void server.middlewares.use(rewrite(server.config.base)),
  }
}

export default defineConfig({
  base: process.env.VITE_BASE ?? '/daftar/',
  plugins: [
    staticPages(),
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',

      manifest: false,
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,webp,webmanifest}'],

        globIgnores: ['brand/**', 'og-image.png', 'features/**'],
        navigateFallbackDenylist: [/\/(features|fal)(\/|$)/],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: ({ url }) =>
              url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com',
            handler: 'CacheFirst',
            options: {
              cacheName: 'daftar-fonts',
              cacheableResponse: { statuses: [0, 200] },
              expiration: { maxEntries: 60, maxAgeSeconds: 365 * 24 * 3600 },
            },
          },
          {
            urlPattern: ({ url }) =>
              url.origin === 'https://cdn.jsdelivr.net' && url.pathname.startsWith('/gh/ganjoor/'),
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'daftar-ganjoor',
              cacheableResponse: { statuses: [0, 200] },
              expiration: { maxEntries: 600, maxAgeSeconds: 60 * 24 * 3600 },
            },
          },
        ],
      },
    }),
  ],
})
