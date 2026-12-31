import type { MetadataRoute } from 'next'
import { site } from '@/lib/content'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { 'pt-BR': `${site.url}/`, en: `${site.url}/en/` }
  return [
    { url: `${site.url}/`, alternates: { languages } },
    { url: `${site.url}/en/`, alternates: { languages } },
  ]
}
