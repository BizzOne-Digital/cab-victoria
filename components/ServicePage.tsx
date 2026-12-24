import Image from 'next/image'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import JsonLd from '@/components/JsonLd'
import { SITE, PHONE_TEL, EMAIL, breadcrumbLd, type Crumb } from '@/lib/seo'

export type Faq = { q: string; a: string }
export type Section = { h2: string; intro?: string; items?: { title?: string; text: string; href?: string }[] }

export type ServicePageProps = {
  path: string
  crumbs: Crumb[]
  schemaType: 'Service' | 'TouristTrip'
  schemaName: string
  serviceType: string
  eyebrow: string
  h1: string
  intro: string[]
  heroImg: string
  heroAlt: string
  message: string // pre-filled text / WhatsApp message
  sections: Section[]
  faqs: Faq[]
  related: { href: string; label: string }[]
}

const Tick = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: 5 }} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

function BookButtons({ message, center }: { message: string; center?: boolean }) {
  const m = encodeURIComponent(message)
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: center ? 'center' : 'flex-start' }}>
      <a href={`mailto:${EMAIL}?subject=${m}`} className="btn-primary">✉ Email to Book a Cab</a>
      <a href={`sms:${PHONE_TEL}?body=${m}`} className="btn-secondary">💬 Text</a>
      <a href={`https://wa.me/12509868284?text=${m}`} className="btn-secondary" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a href={`tel:${PHONE_TEL}`} className="btn-secondary">📞 Call</a>
    </div>
  )
}

export default function ServicePage(p: ServicePageProps) {
  const url = `${SITE}${p.path}`
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': p.schemaType,
        name: p.schemaName,
        ...(p.schemaType === 'Service'
          ? { serviceType: p.serviceType, provider: { '@id': `${SITE}/#business` }, areaServed: { '@type': 'City', name: 'Victoria, BC' } }
          : { touristType: p.serviceType, provider: { '@id': `${SITE}/#business` } }),
        description: p.intro[0],
        url,
      },
      breadcrumbLd(p.crumbs),
      {
        '@type': 'FAQPage',
        mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }

  return (
    <>
      <JsonLd data={ld} />

      {/* Hero */}
      <section style={{ minHeight: 'clamp(360px,55vw,560px)', position: 'relative', display: 'flex', alignItems: 'flex-end', padding: '140px 0 40px', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image src={p.heroImg} alt={p.heroAlt} fill sizes="100vw" style={{ objectFit: 'cover' }} priority />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg,rgba(0,0,0,0.95) 0%,rgba(0,0,0,0.55) 60%,rgba(0,0,0,0.3) 100%)' }} />
        </div>
        <div className="wrap" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
          <Breadcrumbs crumbs={p.crumbs} />
          <div className="gold-bar" />
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 6 }}>{p.eyebrow}</p>
          <h1 className="font-display" style={{ fontSize: 'clamp(2.2rem,7vw,5rem)', lineHeight: 0.95, marginBottom: 14 }}>{p.h1}</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 640, lineHeight: 1.8, marginBottom: 20, fontSize: 'clamp(13px,1.8vw,15px)' }}>{p.intro[0]}</p>
          <BookButtons message={p.message} />
        </div>
      </section>

      <section style={{ background: '#0a0a0a', padding: 'clamp(36px,5vw,64px) 0' }}>
        <div className="wrap" style={{ maxWidth: 880 }}>
          {p.intro.slice(1).map((t) => (
            <p key={t} style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.9, marginBottom: 16, fontSize: 'clamp(13px,1.8vw,15px)' }}>{t}</p>
          ))}

          {p.sections.map((s) => (
            <div key={s.h2} style={{ marginTop: 40 }}>
              <h2 className="font-display" style={{ fontSize: 'clamp(1.5rem,3.5vw,2.4rem)', lineHeight: 1, marginBottom: 12, color: '#e8e8e8' }}>{s.h2}</h2>
              {s.intro && <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, marginBottom: 14, fontSize: 14 }}>{s.intro}</p>}
              {s.items && (
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, padding: 0 }}>
                  {s.items.map((it) => (
                    <li key={it.text} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>
                      <Tick />
                      <span>
                        {it.title && <strong style={{ color: '#e8e8e8' }}>{it.title}: </strong>}
                        {it.text}
                        {it.href && (
                          <>
                            {' '}
                            <Link href={it.href} style={{ color: 'var(--gold)' }}>See the fleet</Link>
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div style={{ marginTop: 48 }}>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.5rem,3.5vw,2.4rem)', lineHeight: 1, marginBottom: 16, color: '#e8e8e8' }}>Frequently Asked Questions</h2>
            {p.faqs.map((f) => (
              <div key={f.q} style={{ borderTop: '1px solid #1a1a1a', padding: '16px 0' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: '#e8e8e8', marginBottom: 6 }}>{f.q}</h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.8 }}>{f.a}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40 }}>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.3rem,3vw,2rem)', lineHeight: 1, marginBottom: 12, color: '#e8e8e8' }}>Related Services in Victoria</h2>
            <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: 10, padding: 0 }}>
              {p.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="btn-secondary" style={{ fontSize: 11, padding: '8px 14px' }}>{r.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={{ background: '#080808', padding: 'clamp(40px,6vw,60px) 24px', borderTop: '1px solid #1a1a1a', textAlign: 'center' }}>
        <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem,5vw,3.2rem)', marginBottom: 10 }}>Ready to Book?</h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 24, fontSize: 13 }}>
          Text 2 to 3 hours ahead with your pickup location, date, time, passengers and bags. Jay replies personally.
        </p>
        <BookButtons message={p.message} center />
      </section>
    </>
  )
}
