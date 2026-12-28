import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

/** Only the landing page: the rest is access or private. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }]
}
