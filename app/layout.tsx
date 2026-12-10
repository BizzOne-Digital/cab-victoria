import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Analytics from '@/components/Analytics'
import { Bebas_Neue, Outfit } from 'next/font/google'

const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'], display: 'swap', variable: '--font-bebas' })
const outfit = Outfit({ weight: ['300', '400', '500', '600', '700'], subsets: ['latin'], display: 'swap', variable: '--font-outfit' })

const SITE = 'https://www.bookacab.ca'
const HOME_TITLE = 'Private Driver & Airport Transfers Victoria BC | BookaCab'
const HOME_DESC =
  'Book Jay for airport and ferry transfers, wheelchair accessible rides, private tours and limo service in Victoria, BC. Call, text or WhatsApp to book.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: HOME_TITLE, template: '%s | BookaCab' },
  description: HOME_DESC,
  alternates: { canonical: '/' },
  openGraph: {
    siteName: 'BookaCab Victoria',
    locale: 'en_CA',
    type: 'website',
    url: '/',
    title: HOME_TITLE,
    description: HOME_DESC,
  },
  twitter: { card: 'summary_large_image' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TaxiService',
      '@id': `${SITE}/#business`,
      name: 'BookaCab Victoria',
      url: SITE,
      image: `${SITE}/opengraph-image`,
      email: '1cab.victoria@gmail.com',
      telephone: '+1-250-986-8284',
      founder: { '@type': 'Person', name: 'Jaydeep Mohan' },
      areaServed: { '@type': 'City', name: 'Victoria, BC' },
      // TODO [CONFIRM]: switch email to a domain address if agreed; add sameAs (Google Business Profile, TripAdvisor, Viator, socials)
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: SITE,
      name: 'BookaCab Victoria',
      publisher: { '@id': `${SITE}/#business` },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${bebas.variable} ${outfit.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navbar />
        <main style={{ minHeight: '100vh' }}>
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
