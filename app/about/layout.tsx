import JsonLd from '@/components/JsonLd'
import { pageMeta, breadcrumbLd } from '@/lib/seo'

export const metadata = pageMeta(
  '/about',
  'About Jay, Your Private Driver in Victoria | BookaCab',
  'Meet Jaydeep (Jay) Mohan, the driver behind BookaCab Victoria. When you call, Jay answers; when you book, Jay drives. Personal, safe and on time.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'About Jay', path: '/about' }]) }} />
      {children}
    </>
  )
}
