'use client'
import Script from 'next/script'
import { useEffect } from 'react'

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

declare global {
  interface Window { dataLayer: Record<string, unknown>[] }
}

/**
 * Loads Google Tag Manager (only when NEXT_PUBLIC_GTM_ID is set) and pushes lead-click
 * events to the dataLayer: click_to_call, click_to_text, click_whatsapp, click_email, click_review.
 * In GTM: create Custom Event triggers with these names and send them to GA4 as events.
 */
export default function Analytics() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || []
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a')
      if (!a) return
      const href = a.getAttribute('href') || ''
      let event = ''
      if (href.startsWith('tel:')) event = 'click_to_call'
      else if (href.startsWith('sms:')) event = 'click_to_text'
      else if (href.includes('wa.me/')) event = 'click_whatsapp'
      else if (href.startsWith('mailto:')) event = 'click_email'
      else if (href.includes('g.page/r/')) event = 'click_review'
      if (!event) return
      let service = ''
      try {
        const msg = href.includes('wa.me/')
          ? new URL(href).searchParams.get('text')
          : href.includes('body=') ? decodeURIComponent(href.split('body=')[1]) : null
        service = msg?.replace(/^Hi Jay,?\s*/i, '').slice(0, 100) || ''
      } catch {}
      window.dataLayer.push({ event, page: window.location.pathname, link_url: href, service })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  if (!GTM_ID) return null
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  )
}
