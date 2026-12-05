import type { MetadataRoute } from 'next'
import { SITE_ORIGIN, SITE_URL } from '@constants/site'

// Required by `output: 'export'`, so the file is generated at build time.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, { url: `${SITE_ORIGIN}/privacy` }]
}
