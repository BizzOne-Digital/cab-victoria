import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

export function ogImage(topic: string, sub: string) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#080808', padding: 72, color: '#fff', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', fontSize: 44, fontWeight: 800, color: '#F5A623', letterSpacing: 4 }}>BOOK A CAB VICTORIA</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', width: 90, height: 6, background: '#F5A623', marginBottom: 28 }} />
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 800, lineHeight: 1.05 }}>{topic}</div>
          <div style={{ display: 'flex', fontSize: 32, color: 'rgba(255,255,255,0.65)', marginTop: 18 }}>{sub}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 36, fontWeight: 700 }}>Call, text or WhatsApp: +1 (250) 986-8284</div>
      </div>
    ),
    ogSize,
  )
}
