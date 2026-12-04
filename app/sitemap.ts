import { MetadataRoute } from 'next'
import { serviceOfferings } from '@/lib/services-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ['id', 'en', 'zh', 'ko', 'ja']
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://greenfield.com'
  
  const routes = [
    '',
    '/tentang-kami',
    '/layanan',
    ...serviceOfferings.map((service) => `/layanan/${service.slug}`),
    '/portofolio',
    '/tenaga-ahli',
    '/legalitas',
    '/kontak-kami',
  ]

  const sitemap: MetadataRoute.Sitemap = []

  locales.forEach((locale) => {
    routes.forEach((route) => {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.8,
      })
    })
  })

  return sitemap
}
