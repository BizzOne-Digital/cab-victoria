'use client'
import { useEffect, useState } from 'react'

const KEY = 'reachout_shown'

/** "Reach out" booking popup: shows once per session, 2 minutes after the visitor first scrolls. */
export default function ReachOutPopup() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return
    let timer: ReturnType<typeof setTimeout> | undefined
    const onScroll = () => {
      window.removeEventListener('scroll', onScroll)
      timer = setTimeout(() => {
        sessionStorage.setItem(KEY, '1')
        setShow(true)
      }, 120000)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); if (timer) clearTimeout(timer) }
  }, [])

  if (!show) return null
  const btn = { display: 'block', padding: '9px 6px', textAlign: 'center' as const, borderRadius: 4, fontSize: 12, fontWeight: 700, textDecoration: 'none' }
  return (
    <div role="dialog" aria-labelledby="reachout-title"
      style={{ position: 'fixed', right: 16, bottom: 16, left: 'auto', zIndex: 2000, width: 'min(320px, calc(100vw - 32px))', background: '#0f0f0f', border: '1px solid rgba(245,166,35,0.4)', borderRadius: 8, padding: '16px 16px 14px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
      <button onClick={() => setShow(false)} aria-label="Close" style={{ position: 'absolute', top: 4, right: 6, width: 36, height: 36, background: 'none', border: 'none', color: '#bbb', fontSize: 22, cursor: 'pointer' }}>×</button>
      <p id="reachout-title" style={{ fontSize: 15, fontWeight: 700, color: 'var(--gold)', marginBottom: 4, paddingRight: 28 }}>Reach out to book</p>
      <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, marginBottom: 12 }}>Send Jay your date, time, pickup and passengers. He replies personally.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6 }}>
        <a href="mailto:1cab.victoria@gmail.com?subject=Book a Cab" style={{ ...btn, background: 'var(--gold)', color: '#000' }}>Email</a>
        <a href="sms:+12509868284" style={{ ...btn, background: '#1a1a1a', color: '#ddd', border: '1px solid #2a2a2a' }}>Text</a>
        <a href="https://wa.me/12509868284?text=Hi Jay, I'd like to book a ride." target="_blank" rel="noopener noreferrer" style={{ ...btn, background: '#25D366', color: '#fff' }}>WhatsApp</a>
        <a href="tel:+12509868284" style={{ ...btn, background: '#1a1a1a', color: '#ddd', border: '1px solid #2a2a2a' }}>Call</a>
      </div>
    </div>
  )
}
