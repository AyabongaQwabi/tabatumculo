import type { MetadataRoute } from 'next'

// Search and AI answer engines (GPTBot, ClaudeBot, PerplexityBot, Google-Extended)
// are all allowed: only private and transactional routes are excluded.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ["/api/", "/order/", "/cart"] }],
    sitemap: 'https://tabat.umculo.app/sitemap.xml',
  }
}
