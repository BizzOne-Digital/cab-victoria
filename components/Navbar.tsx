'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [fabOpen, setFabOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on route change (state-during-render pattern, avoids setState in an effect)
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) { setPrevPath(pathname); setOpen(false); setFabOpen(false) }

  const links: { href: string; label: string; children?: { href: string; label: string }[] }[] = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services', children: [
      { href: '/services', label: 'All Services' },
      { href: '/airport-ferry-transfers', label: 'Airport & Ferry Transfers' },
      { href: '/wheelchair-accessible-rides', label: 'Wheelchair Accessible Rides' },
      { href: '/limousine-service', label: 'Limousine Service' },
    ] },
    { href: '/tours', label: 'Tours', children: [
      { href: '/tours', label: 'City Tours' },
      { href: '/tours/butchart-gardens', label: 'Butchart Gardens' },
      { href: '/tours/cowichan-valley-wine-tour', label: 'Cowichan Valley' },
      { href: '/tours/malahat-skywalk', label: 'Malahat SkyWalk' },
    ] },
    { href: '/fleet', label: 'Fleet' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]
  const isActive = (l: { href: string; children?: { href: string }[] }) =>
    pathname === l.href || !!l.children?.some(c => pathname === c.href)

  return (
    <>
      <style>{`
        .nb-topbar { display:flex; }
        .nb-desktop { display:flex; }
        .nb-burger  { display:none; }
        .nb-dd { position:relative; }
        .nb-dd-menu { display:none; position:absolute; top:100%; left:-14px; padding-top:12px; z-index:1001; }
        .nb-dd:hover .nb-dd-menu, .nb-dd:focus-within .nb-dd-menu { display:block; }
        .nb-dd-inner { background:rgba(10,10,10,0.98); border:1px solid rgba(245,166,35,0.2); border-radius:4px; padding:6px 0; min-width:230px; box-shadow:0 8px 28px rgba(0,0,0,0.6); }
        .nb-dd-link { display:block; padding:9px 16px; font-size:12px; font-weight:600; color:#bbb; text-decoration:none; white-space:nowrap; }
        .nb-dd-link:hover { background:rgba(245,166,35,0.08); color:var(--gold); }
        .fab-wrap { position:fixed; top:110px; right:18px; z-index:999; }
        .fab-btn { width:44px; height:44px; border-radius:50%; background:var(--gold); border:none; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 14px rgba(245,166,35,0.35); transition:transform 0.2s; }
        .fab-btn:hover { transform:scale(1.08); }
        .fab-menu { position:absolute; top:52px; right:0; background:rgba(15,15,15,0.98); border:1px solid rgba(245,166,35,0.2); border-radius:6px; padding:8px 0; min-width:180px; backdrop-filter:blur(12px); box-shadow:0 8px 28px rgba(0,0,0,0.6); }
        .fab-item { display:flex; align-items:center; gap:10px; padding:10px 16px; font-size:12px; font-weight:600; color:#ccc; text-decoration:none; transition:background 0.15s; white-space:nowrap; }
        .fab-item:hover { background:rgba(245,166,35,0.08); color:var(--gold); }
        @media(max-width:768px){
          .nb-topbar  { display:none !important; }
          .nb-desktop { display:none !important; }
          .nb-burger  { display:flex !important; }
          .fab-wrap   { top:78px; right:14px; }
        }
      `}</style>

      <header style={{
        position:'fixed', top:0, left:0, right:0, zIndex:1000,
        background: scrolled||open ? 'rgba(8,8,8,0.98)' : 'transparent',
        backdropFilter: scrolled||open ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(245,166,35,0.15)' : '1px solid transparent',
        transition:'all 0.3s ease',
      }}>

        {/* Top contact bar — desktop only */}
        <div className="nb-topbar" style={{
          background:'rgba(245,166,35,0.07)',
          borderBottom:'1px solid rgba(245,166,35,0.1)',
          padding:'5px 0',
        }}>
          <div style={{maxWidth:1200,margin:'0 auto',padding:'0 24px',display:'flex',gap:6,justifyContent:'flex-end',width:'100%',flexWrap:'wrap'}}>
            {[
              {href:'mailto:1cab.victoria@gmail.com',label:'✉ Email',bg:'var(--gold)',color:'#000'},
              {href:'https://g.page/r/CU7QJF11gO34EBI/review',label:'⭐ Google Review',bg:'#4285F4',color:'#fff',ext:true},
              {href:'https://www.tripadvisor.com/UserReviewEdit-g181772-d34500352-Explore_Victoria_BC_with_Private_Bus-Sidney_Victoria_Capital_Regional_District_Vancouver_Is.html',label:'Review on TripAdvisor',bg:'#4285F4',color:'#fff',ext:true},
              {href:'sms:+12509868284',label:'Text',bg:'#1a1a1a',color:'#ccc',border:'1px solid #2a2a2a'},
              {href:'https://wa.me/12509868284',label:'WhatsApp',bg:'#25D366',color:'#fff',ext:true},
              {href:'tel:+12509868284',label:'📞 Call',bg:'#1a1a1a',color:'#ccc',border:'1px solid #2a2a2a'},
            ].map(b => (
              <a key={b.label} href={b.href}
                target={b.ext ? '_blank' : undefined}
                rel={b.ext ? 'noopener noreferrer' : undefined}
                style={{display:'flex',alignItems:'center',gap:4,padding:'4px 12px',borderRadius:2,fontSize:11,fontWeight:700,letterSpacing:'0.05em',textTransform:'uppercase',background:b.bg,color:b.color,textDecoration:'none',border:b.border||'none',whiteSpace:'nowrap'}}
              >{b.label}</a>
            ))}
          </div>
        </div>

        {/* Main nav */}
        <nav style={{maxWidth:1200,margin:'0 auto',padding:'0 24px',display:'flex',alignItems:'center',justifyContent:'space-between',height:68}}>
          <Link href="/" style={{textDecoration:'none',display:'flex',alignItems:'center',gap:10}}>
            <Image src="/logo-icon.png" alt="Book A Cab Victoria logo" width={152} height={200} priority className="nb-logo" style={{height:48,width:'auto',filter:'drop-shadow(0 2px 8px rgba(0,0,0,0.4))'}} />
            <span style={{display:'flex',flexDirection:'column',lineHeight:1}}>
              <span className="font-display" style={{fontSize:'1.55rem',color:'#fff',letterSpacing:'0.04em'}}>Book A Cab</span>
              <span style={{fontSize:9,fontWeight:700,letterSpacing:'0.22em',textTransform:'uppercase',color:'var(--gold)',marginTop:2}}>Victoria</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="nb-desktop" style={{gap:'1.75rem',alignItems:'center'}}>
            {links.map(l => {
              const link = (
                <Link key={l.href} href={l.href} style={{
                  textDecoration:'none',fontSize:12,fontWeight:600,
                  letterSpacing:'0.09em',textTransform:'uppercase',
                  color: isActive(l) ? 'var(--gold)' : 'rgba(255,255,255,0.6)',
                  borderBottom: isActive(l) ? '1px solid var(--gold)' : '1px solid transparent',
                  paddingBottom:2,transition:'color 0.2s',
                }}
                  onMouseEnter={e=>(e.currentTarget.style.color='#fff')}
                  onMouseLeave={e=>(e.currentTarget.style.color=isActive(l)?'var(--gold)':'rgba(255,255,255,0.6)')}
                >{l.label}{l.children ? ' ▾' : ''}</Link>
              )
              if (!l.children) return link
              return (
                <div key={l.href} className="nb-dd">
                  {link}
                  <div className="nb-dd-menu"><div className="nb-dd-inner">
                    {l.children.map(c => <Link key={c.href+c.label} href={c.href} className="nb-dd-link">{c.label}</Link>)}
                  </div></div>
                </div>
              )
            })}
          </div>

          {/* Hamburger */}
          <button className="nb-burger" onClick={()=>setOpen(!open)} aria-label="Menu"
            style={{background:'none',border:'1px solid rgba(255,255,255,0.15)',borderRadius:4,color:'#fff',cursor:'pointer',padding:'6px 10px',alignItems:'center',justifyContent:'center'}}
          >
            {open
              ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            }
          </button>
        </nav>

        {/* Mobile drawer */}
        {open && (
          <div style={{background:'rgba(8,8,8,0.99)',borderTop:'1px solid rgba(245,166,35,0.1)',padding:'12px 16px 20px'}}>
            {links.map(l => (
              <div key={l.href}>
                <Link href={l.href} style={{
                  display:'block',padding:'13px 0',fontSize:15,fontWeight:600,
                  letterSpacing:'0.06em',textTransform:'uppercase',
                  color:pathname===l.href?'var(--gold)':'rgba(255,255,255,0.65)',
                  textDecoration:'none',borderBottom:'1px solid rgba(255,255,255,0.06)',
                }}>{l.label}</Link>
                {l.children?.filter(c => c.href !== l.href).map(c => (
                  <Link key={c.href} href={c.href} style={{
                    display:'block',padding:'10px 0 10px 16px',fontSize:13,fontWeight:500,
                    color:pathname===c.href?'var(--gold)':'rgba(255,255,255,0.5)',
                    textDecoration:'none',borderBottom:'1px solid rgba(255,255,255,0.04)',
                  }}>{c.label}</Link>
                ))}
              </div>
            ))}
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginTop:16}}>
              {[
                {href:'mailto:1cab.victoria@gmail.com',label:'✉ Email',bg:'var(--gold)',color:'#000'},
                {href:'https://wa.me/12509868284',label:'WhatsApp',bg:'#25D366',color:'#fff'},
                {href:'sms:+12509868284',label:'Text',bg:'#1a1a1a',color:'#ccc',border:'1px solid #2a2a2a'},
                {href:'tel:+12509868284',label:'📞 Call',bg:'#1a1a1a',color:'#ccc',border:'1px solid #2a2a2a'},
                {href:'https://g.page/r/CU7QJF11gO34EBI/review',label:'⭐ Google Review',bg:'#4285F4',color:'#fff',ext:true},
              {href:'https://www.tripadvisor.com/UserReviewEdit-g181772-d34500352-Explore_Victoria_BC_with_Private_Bus-Sidney_Victoria_Capital_Regional_District_Vancouver_Is.html',label:'Review on TripAdvisor',bg:'#4285F4',color:'#fff',ext:true},
              ].map(b => (
                <a key={b.label} href={b.href}
                  target={b.ext ? '_blank' : undefined}
                  rel={b.ext ? 'noopener noreferrer' : undefined}
                  style={{display:'block',padding:'11px',textAlign:'center',background:b.bg,color:b.color,textDecoration:'none',borderRadius:4,fontSize:12,fontWeight:700,letterSpacing:'0.06em',textTransform:'uppercase',border:b.border||'none'}}
                >{b.label}</a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Floating review button */}
      <div className="fab-wrap">
        <button className="fab-btn" onClick={()=>setFabOpen(!fabOpen)} aria-label="Reviews" aria-expanded={fabOpen}>
          {fabOpen
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            : <svg width="20" height="20" viewBox="0 0 24 24" fill="#000"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          }
        </button>
        {fabOpen && (
          <div className="fab-menu">
            <a className="fab-item" href="https://g.page/r/CU7QJF11gO34EBI/review" target="_blank" rel="noopener noreferrer">⭐ Google Review</a>
            <a className="fab-item" href="https://www.tripadvisor.com/UserReviewEdit-g181772-d34500352-Explore_Victoria_BC_with_Private_Bus-Sidney_Victoria_Capital_Regional_District_Vancouver_Is.html" target="_blank" rel="noopener noreferrer">🦉 Tripadvisor Review</a>
            <a className="fab-item" href="https://g.page/r/CU7QJF11gO34EBI" target="_blank" rel="noopener noreferrer">📖 Read Reviews</a>
          </div>
        )}
      </div>
    </>
  )
}