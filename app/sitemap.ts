import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/"].map((path) => ({ url: `https://tabat.umculo.app${path}` }))
}
