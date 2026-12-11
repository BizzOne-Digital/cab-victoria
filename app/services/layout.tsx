import JsonLd from '@/components/JsonLd'
import { pageMeta, breadcrumbLd } from '@/lib/seo'

export const metadata = pageMeta(
  '/services',
  'Transportation Services in Victoria BC | Book A Cab',
  'Airport and ferry transfers, city tours, wine tours, designated driver, limousine and wheelchair accessible rides in Victoria, BC. One trusted driver.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Services', path: '/services' }]) }} />
      {children}
    </>
  )
}
