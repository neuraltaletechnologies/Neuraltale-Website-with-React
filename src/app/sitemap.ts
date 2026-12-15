import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/seo'

export const dynamic = 'force-static'

const paths = [
  '/',
  '/about/',
  '/services/',
  '/solutions/',
  '/industries/',
  '/case-studies/',
  '/careers/',
  '/contact/',
  '/location/',
  '/support/',
  '/press/',
  '/sitemap-page/',
  '/privacy/',
  '/terms/',
  '/blog/',
  '/blog/captive-portal-mpesa-vouchers-guide/',
  '/blog/domain-types-guide-tanzania/',
  '/blog/omada-vs-unifi-hotels-tanzania/',
  '/blog/sme-networking-questions-before-buying/',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url
  return paths.map((path) => ({ url: new URL(path, origin).href }))
}
