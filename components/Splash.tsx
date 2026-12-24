/**
 * Logo intro on the first page load of a visit, styled like the business card:
 * plane, traveller, wheelchair, logo, then a dotted line. Pure CSS with a tiny inline
 * script that skips it on later loads in the same visit. Under 1.5 s, and page text is
 * always in the HTML.
 */
export default function Splash() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{if(sessionStorage.getItem('bac_splash')){document.documentElement.classList.add('no-splash')}else{sessionStorage.setItem('bac_splash','1')}}catch(e){}",
        }}
      />
      <div className="splash" aria-hidden="true">
        <style>{`
          .no-splash .splash { display:none }
          .splash { position:fixed; inset:0; z-index:5000; background:#fff; display:flex; align-items:center; justify-content:center;
            pointer-events:none; animation: sp-out .3s ease 1.15s forwards; }
          .sp-row { display:flex; align-items:flex-end; gap:clamp(10px,2.2vw,22px); padding:0 16px; }
          .sp-ic { width:clamp(26px,5vw,46px); height:clamp(26px,5vw,46px); fill:#111; opacity:0; animation: sp-pop .3s cubic-bezier(.2,.9,.3,1.4) both; margin-bottom:clamp(4px,1vw,10px); }
          .sp-ic:nth-child(1) { animation-delay:0s }
          .sp-ic:nth-child(2) { animation-delay:.12s }
          .sp-ic:nth-child(3) { animation-delay:.24s }
          .sp-logo { width:clamp(90px,16vw,150px); height:auto; opacity:0; animation: sp-logo .4s cubic-bezier(.2,.9,.3,1.3) .36s both; }
          .sp-dots { height:6px; width:clamp(60px,18vw,190px); margin-bottom:clamp(8px,1.6vw,16px);
            background: radial-gradient(circle, #111 2.2px, transparent 2.6px) left center / 11px 6px repeat-x;
            transform-origin:left; transform:scaleX(0); animation: sp-dots .4s ease-out .7s forwards; }
          @keyframes sp-pop { from { opacity:0; transform:translateY(14px) scale(.6) } to { opacity:1; transform:none } }
          @keyframes sp-logo { from { opacity:0; transform:translateY(-16px) scale(.85) } to { opacity:1; transform:none } }
          @keyframes sp-dots { to { transform:scaleX(1) } }
          @keyframes sp-out { to { opacity:0; visibility:hidden } }
          @media (prefers-reduced-motion: reduce) {
            .splash { animation-delay:.2s }
            .sp-ic, .sp-logo, .sp-dots { animation:none; opacity:1; transform:none }
          }
        `}</style>
        <div className="sp-row">
          {/* plane */}
          <svg className="sp-ic" viewBox="0 0 24 24"><path transform="rotate(45 12 12)" d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" /></svg>
          {/* traveller with luggage */}
          <svg className="sp-ic" viewBox="0 0 24 24">
            <path d="M14.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM10.8 8.9L8 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C15.8 12 17.8 13 20 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L7 8.3V13h2V9.6l1.8-.7" />
            <rect x="1.5" y="15" width="5" height="6.5" rx="1" /><rect x="3" y="13.3" width="2" height="2" rx=".5" fill="none" stroke="#111" strokeWidth=".9" />
          </svg>
          {/* wheelchair */}
          <svg className="sp-ic" viewBox="0 0 24 24"><circle cx="12" cy="2.5" r="2" /><path d="M19 13v-2c-1.54.02-3.09-.75-4.07-1.83l-1.29-1.43c-.17-.19-.38-.34-.61-.45-.01 0-.01-.01-.02-.01H13c-.35-.2-.75-.3-1.19-.26C10.76 7.11 10 8.04 10 9.09V15c0 1.1.9 2 2 2h5v5h2v-5.5c0-1.1-.9-2-2-2h-3v-3.45c1.29 1.07 3.25 1.94 5 1.95zm-6.17 5c-.41 1.16-1.52 2-2.83 2-1.66 0-3-1.34-3-3 0-1.31.84-2.41 2-2.83V12.1a5 5 0 1 0 5.9 5.9h-2.07z" /></svg>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="sp-logo" src="/logo-transparent.png" alt="" width={600} height={468} />
          <div className="sp-dots" />
        </div>
      </div>
    </>
  )
}
