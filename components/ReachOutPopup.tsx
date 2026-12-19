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
  const btn = { display: 'block', padding: '12px', textAlign: 'center' as const, borderRadius: 4, fontSize: 13, fontWeight: 700, textDecoration: 'none' }
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="reachout-title" onClick={() => setShow(false)}
      style={{ position: 'fixed', inset: 0, zIndex: 2000, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={e => e.stopPropagation()}
        style={{ position: 'relative', background: '#0f0f0f', border: '1px solid rgba(245,166,35,0.35)', borderRadius: 6, padding: '28px 22px 22px', maxWidth: 380, width: '100%', textAlign: 'center' }}>
        <button onClick={() => setShow(false)} aria-label="Close" style={{ position: 'absolute', top: 8, right: 10, background: 'none', border: 'none', color: '#aaa', fontSize: 22, cursor: 'pointer' }}>×</button>
        <h2 id="reachout-title" className="font-display" style={{ fontSize: '2rem', color: 'var(--gold)', marginBottom: 6 }}>Reach Out to Book</h2>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 18 }}>
          Planning a ride or tour in Victoria? Send Jay your date, time, pickup and number of passengers. He replies personally.
        </p>
        <div style={{ display: 'grid', gap: 8 }}>
          <a href="mailto:1cab.victoria@gmail.com?subject=Book a Cab" style={{ ...btn, background: 'var(--gold)', color: '#000' }}>✉ Email Jay</a>
          <a href="sms:+12509868284" style={{ ...btn, background: '#1a1a1a', color: '#ddd', border: '1px solid #2a2a2a' }}>💬 Text</a>
          <a href="https://wa.me/12509868284?text=Hi Jay, I'd like to book a ride." target="_blank" rel="noreferrer" style={{ ...btn, background: '#25D366', color: '#fff' }}>WhatsApp</a>
          <a href="tel:+12509868284" style={{ ...btn, background: '#1a1a1a', color: '#ddd', border: '1px solid #2a2a2a' }}>📞 Call</a>
        </div>
      </div>
    </div>
  )
}
