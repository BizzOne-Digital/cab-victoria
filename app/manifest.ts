import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Book A Cab Victoria',
    short_name: 'Book A Cab',
    description: 'Private driver, airport transfers, tours and wheelchair accessible rides in Victoria, BC.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080808',
    theme_color: '#F5A623',
    icons: [
      { src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
