import JsonLd from '@/components/JsonLd'
import { pageMeta, breadcrumbLd } from '@/lib/seo'

export const metadata = pageMeta(
  '/about',
  'About Jay, Your Private Driver in Victoria | Book A Cab',
  'Meet Jaydeep (Jay) Mohan, the driver behind Book A Cab Victoria. When you call, Jay answers; when you book, Jay drives. Personal, safe and on time.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumbLd([{ name: 'About Jay', path: '/about' }]) }} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Jaydeep (Jay) Mohan',
          jobTitle: 'Personal Driver and Tour Guide, Owner of Book A Cab',
          worksFor: { '@id': 'https://www.bookacab.ca/#business' },
          url: 'https://www.bookacab.ca/about',
          award: 'Victoria Hospitality Award',
          sameAs: [
            'https://g.page/r/CU7QJF11gO34EBI',
            'https://www.viator.com/tours/Vancouver-Island/Personalized-Victoria-City-Tours-and-Accessible-Transportation/d30423-5664162P3',
          ],
        }}
      />
      {children}
    </>
  )
}
