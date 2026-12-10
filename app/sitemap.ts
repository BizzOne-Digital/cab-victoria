import type { MetadataRoute } from 'next'

const BASE = 'https://www.bookacab.ca'
const pages = [
  '',
  '/services',
  '/airport-ferry-transfers',
  '/wheelchair-accessible-rides',
  '/limousine-service',
  '/tours',
  '/tours/butchart-gardens',
  '/tours/cowichan-valley-wine-tour',
  '/tours/malahat-skywalk',
  '/fleet',
  '/about',
  '/contact',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${BASE}${p}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.8,
  }))
}
