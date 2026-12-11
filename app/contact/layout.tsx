import JsonLd from '@/components/JsonLd'
import { pageMeta, breadcrumbLd } from '@/lib/seo'

export const metadata = pageMeta(
  '/contact',
  'Book a Ride in Victoria BC | Contact Book A Cab',
  'Book airport transfers, tours or accessible rides in Victoria, BC. Call, text or WhatsApp Jay at (250) 986-8284 or send an email. Quick replies.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'Contact', path: '/contact' }]) }} />
      {children}
    </>
  )
}
