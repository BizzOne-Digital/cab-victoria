import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Analytics from '@/components/Analytics'
import ReachOutPopup from '@/components/ReachOutPopup'
import Splash from '@/components/Splash'
import { Bebas_Neue, Outfit } from 'next/font/google'

const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'], display: 'swap', variable: '--font-bebas' })
const outfit = Outfit({ weight: ['300', '400', '500', '600', '700'], subsets: ['latin'], display: 'swap', variable: '--font-outfit' })

const SITE = 'https://www.bookacab.ca'
const HOME_TITLE = 'Book A Cab Victoria | Private Driver & Airport Transfers'
const HOME_DESC =
  'Book A Cab Victoria: private driver for airport and ferry transfers, wheelchair accessible rides, tours and limo service. Call, text or WhatsApp Jay.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: HOME_TITLE },
  description: HOME_DESC,
  alternates: { canonical: '/' },
  openGraph: {
    siteName: 'Book A Cab Victoria',
    locale: 'en_CA',
    type: 'website',
    url: '/',
    title: HOME_TITLE,
    description: HOME_DESC,
  },
  twitter: { card: 'summary_large_image' },
  icons: { apple: '/apple-icon.png' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TaxiService',
      '@id': `${SITE}/#business`,
      name: 'Book A Cab',
      alternateName: ['Book A Cab Victoria', 'Bookacab Victoria', 'BookaCab', 'bookacab.ca'],
      url: SITE,
      image: `${SITE}/opengraph-image`,
      logo: `${SITE}/logo.png`,
      email: '1cab.victoria@gmail.com',
      telephone: '+1-250-986-8284',
      founder: { '@type': 'Person', name: 'Jaydeep Mohan' },
      areaServed: { '@type': 'City', name: 'Victoria, BC' },
      sameAs: ['https://g.page/r/CU7QJF11gO34EBI', 'https://www.viator.com/tours/Vancouver-Island/Personalized-Victoria-City-Tours-and-Accessible-Transportation/d30423-5664162P3'],
      // TODO [CONFIRM]: switch email to a domain address if agreed (Google Business Profile, TripAdvisor, Viator, socials)
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: SITE,
      name: 'Book A Cab Victoria',
      alternateName: ['Book A Cab', 'BookaCab', 'bookacab.ca'],
      publisher: { '@id': `${SITE}/#business` },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${bebas.variable} ${outfit.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Splash />
        <Navbar />
        <main style={{ minHeight: '100vh' }}>
          {children}
        </main>
        <Footer />
        <Analytics />
        <ReachOutPopup />
      </body>
    </html>
  )
}
