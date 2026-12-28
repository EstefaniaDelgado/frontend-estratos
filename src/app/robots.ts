import type { MetadataRoute } from 'next'
import { ROUTES } from '@/lib/routes'
import { SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: ROUTES.home, disallow: ROUTES.dashboard },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
