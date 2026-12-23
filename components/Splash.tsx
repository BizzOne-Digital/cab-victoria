/**
 * Logo intro shown on first page load. Pure CSS (no JavaScript needed), so the page
 * content is still in the HTML for Google and the overlay always hides itself.
 */
export default function Splash() {
  return (
    <div className="splash" aria-hidden="true">
      <style>{`
        .splash { position:fixed; inset:0; z-index:5000; background:#fff; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px;
          animation: splash-out .45s ease 1.6s forwards; }
        .splash img { width:min(46vw,220px); height:auto; animation: splash-logo 1s cubic-bezier(.2,.9,.3,1.3) both; }
        .splash-bar { width:min(40vw,180px); height:3px; background:#f1f1f1; border-radius:2px; overflow:hidden; }
        .splash-bar::after { content:''; display:block; height:100%; width:100%; background:#F5A623; transform-origin:left; animation: splash-load 1.5s ease both; }
        @keyframes splash-logo { 0% { opacity:0; transform:translateY(18px) scale(.85) } 100% { opacity:1; transform:none } }
        @keyframes splash-load { from { transform:scaleX(0) } to { transform:scaleX(1) } }
        @keyframes splash-out { to { opacity:0; visibility:hidden; pointer-events:none } }
        @media (prefers-reduced-motion: reduce) { .splash { animation-delay:.3s } .splash img, .splash-bar::after { animation:none } }
      `}</style>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-transparent.png" alt="" width={600} height={468} />
      <div className="splash-bar" />
    </div>
  )
}
