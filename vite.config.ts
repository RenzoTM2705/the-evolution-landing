import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { existsSync, readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'

/**
 * Preloads the two latin variable fonts the hero needs (Phase 5, LCP).
 * They are only discovered once CSS applies and text renders; preloading
 * starts both downloads together with the JavaScript.
 */
function preloadCriticalFonts(): Plugin {
  const critical = [/anybody-latin-wdth-normal-.*\.woff2$/, /newsreader-latin-opsz-normal-.*\.woff2$/]
  return {
    name: 'preload-critical-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).filter((f) => critical.some((re) => re.test(f)))
        return files.map((file) => ({
          tag: 'link',
          attrs: { rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' },
          injectTo: 'head',
        }))
      },
    },
  }
}

/**
 * Production URL for canonical, Open Graph, robots.txt and sitemap.xml:
 * SITE_URL if set, else Vercel's production domain. Without one, those absolute
 * tags are omitted (relative Open Graph images are not reliable).
 */
function siteUrl(): string | undefined {
  const explicit = process.env.SITE_URL
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const url = explicit ?? (vercel ? `https://${vercel}` : undefined)
  return url?.replace(/\/$/, '')
}

function seoFiles(): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    transformIndexHtml(html) {
      const url = siteUrl()
      if (!url) return html
      return {
        html: html.replace('content="/og-image.png"', `content="${url}/og-image.png"`),
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: `${url}/` }, injectTo: 'head' },
        ],
      }
    },
    generateBundle() {
      const url = siteUrl()
      const robots = ['User-agent: *', 'Allow: /', ...(url ? [`Sitemap: ${url}/sitemap.xml`] : [])].join('\n') + '\n'
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (url) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc></url>\n</urlset>\n`,
        })
      }
    },
  }
}

/**
 * The site-wide security headers of vercel.json, also sent by `vite preview`,
 * so the end-to-end tests run under the production Content Security Policy.
 */
function productionHeaders(): Record<string, string> {
  const config = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8')) as {
    headers: { source: string; headers: { key: string; value: string }[] }[]
  }
  const global = config.headers.find((h) => h.source === '/(.*)')?.headers ?? []
  // HSTS and upgrade-insecure-requests only make sense over HTTPS.
  return Object.fromEntries(
    global
      .filter((h) => h.key !== 'Strict-Transport-Security')
      .map((h) => [h.key, h.value.replace('; upgrade-insecure-requests', '')]),
  )
}

/**
 * `vite preview` answers unknown paths with dist/404.html and status 404, as
 * Vercel does (the site has a single page and no client-side routing).
 */
function preview404(): Plugin {
  return {
    name: 'preview-404',
    configurePreviewServer(server) {
      const dist = new URL('./dist/', import.meta.url)
      server.middlewares.use((req, res, next) => {
        const path = decodeURIComponent((req.url ?? '/').split('?')[0]!)
        if (path === '/' || existsSync(new URL(`.${path}`, dist))) return next()
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(readFileSync(new URL('404.html', dist)))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadCriticalFonts(), seoFiles(), preview404()],
  preview: { headers: productionHeaders() },
})
