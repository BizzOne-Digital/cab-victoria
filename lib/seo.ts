import type { Metadata } from 'next'

export const SITE = 'https://www.bookacab.ca'
export const PHONE_DISPLAY = '+1 (250) 986-8284'
export const PHONE_TEL = '+12509868284'
export const EMAIL = '1cab.victoria@gmail.com' // [CONFIRM] switch to a domain email if the client agrees
export const REVIEW_URL = 'https://g.page/r/CU7QJF11gO34EBI/review'

/** Full per-page metadata. openGraph is replaced (not merged) per segment, so shared fields are repeated here. */
/** Set ownOgImage when the route has its own opengraph-image.tsx (metadata images would override it). */
export function pageMeta(path: string, title: string, description: string, ownOgImage = false): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: 'Book A Cab Victoria',
      locale: 'en_CA',
      type: 'website',
      url: path,
      title,
      description,
      ...(ownOgImage ? {} : { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Book A Cab Victoria' }] }),
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbLd(crumbs: Crumb[]) {
  const all = [{ name: 'Home', path: '/' }, ...crumbs]
  return {
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE}${c.path === '/' ? '/' : c.path}`,
    })),
  }
}
