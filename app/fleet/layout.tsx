import JsonLd from '@/components/JsonLd'
import { pageMeta, breadcrumbLd } from '@/lib/seo'

export const metadata = pageMeta(
  '/fleet',
  'Our Fleet: Wheelchair Van, Limo & 20-Seat Bus | Book A Cab',
  'Compare Book A Cab’s 8 vehicles in Victoria, BC: town car, Cadillac Escalade SUV, wheelchair van, stretch limo and group bus for up to 20 passengers.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Fleet', path: '/fleet' }]) }} />
      {children}
    </>
  )
}
