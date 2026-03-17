import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const s = {
  nav: {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
    background: 'rgba(8,11,15,0.94)', backdropFilter: 'blur(14px)',
    borderBottom: '1px solid var(--border)',
    padding: '0 32px', height: '60px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  logo: { display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },
  skull: {
    width: '32px', height: '32px',
    background: 'var(--orange-d)', border: '1px solid rgba(232,98,26,0.4)',
    borderRadius: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px',
  },
  links: { display: 'flex', alignItems: 'center', gap: '4px' },
  right: { display: 'flex', alignItems: 'center', gap: '10px' },
  cta: {
    background: 'var(--orange)', color: '#fff', border: 'none',
    padding: '8px 18px', borderRadius: '5px',
    fontFamily: 'var(--fh)', fontSize: '14px', fontWeight: 600, letterSpacing: '.5px',
  },
  pill: (online) => ({
    display: 'flex', alignItems: 'center', gap: '6px',
    fontFamily: 'var(--fm)', fontSize: '10px',
    color: online ? 'var(--green)' : 'var(--red)',
    padding: '6px 12px',
    background: online ? 'rgba(62,207,142,.08)' : 'rgba(232,69,74,.08)',
    border: `1px solid ${online ? 'rgba(62,207,142,.2)' : 'rgba(232,69,74,.2)'}`,
    borderRadius: '20px',
  }),
  dot: (online) => ({
    width: '6px', height: '6px', borderRadius: '50%',
    background: online ? 'var(--green)' : 'var(--red)',
    animation: online ? 'blink 2s ease-in-out infinite' : 'none',
  }),
}

export default function Nav({ operatorOnline }) {
  const nav = useNavigate()
  const loc = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const link = (path, label) => (
    <button onClick={() => { nav(path); setMenuOpen(false) }} style={{
      padding: '7px 14px', borderRadius: '5px',
      fontFamily: 'var(--fm)', fontSize: '11px', letterSpacing: '1px',
      color: loc.pathname === path ? 'var(--orange)' : 'var(--muted2)',
      background: 'transparent', border: 'none',
      transition: 'color .15s',
    }}>
      {label}
    </button>
  )

  return (
    <>
      <nav style={s.nav}>
        <div style={s.logo} onClick={() => nav('/')}>
          <div style={s.skull}>☠</div>
          <div>
            <div style={{ fontFamily: 'var(--fh)', fontSize: '18px', fontWeight: 700, letterSpacing: '.5px' }}>DARK AETHER</div>
            <div style={{ fontFamily: 'var(--fm)', fontSize: '9px', color: 'var(--orange)', letterSpacing: '2px' }}>BO7 SERVICES</div>
          </div>
        </div>

        <div style={s.links} className="desktop-nav">
          {link('/', 'HOME')}
          {link('/queue', 'BOOK A RUN')}
          {link('/about', 'ABOUT')}
          {link('/operator', 'OPERATOR')}
        </div>

        <div style={s.right}>
          <div style={s.pill(operatorOnline)}>
            <div style={s.dot(operatorOnline)}></div>
            {operatorOnline ? 'OPERATOR ONLINE' : 'OPERATOR OFFLINE'}
          </div>
          <button style={s.cta} onClick={() => nav('/queue')}>BOOK NOW</button>
          <button
            onClick={() => setMenuOpen(m => !m)}
            style={{ background: 'none', border: '1px solid var(--border2)', borderRadius: '5px', padding: '6px 10px', color: 'var(--text)', fontSize: '16px' }}
            className="hamburger"
          >☰</button>
        </div>
      </nav>

      {menuOpen && (
        <div style={{
          position: 'fixed', top: '60px', left: 0, right: 0, zIndex: 499,
          background: 'var(--s1)', borderBottom: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column', padding: '8px',
        }}>
          {[['/', 'HOME'], ['/queue', 'BOOK A RUN'], ['/about', 'ABOUT'], ['/operator', 'OPERATOR']].map(([p, l]) => (
            <button key={p} onClick={() => { nav(p); setMenuOpen(false) }} style={{
              padding: '12px 16px', borderRadius: '6px', fontFamily: 'var(--fm)', fontSize: '13px',
              color: 'var(--muted2)', background: 'transparent', border: 'none', textAlign: 'left',
            }}>{l}</button>
          ))}
        </div>
      )}

      <style>{`
        @media(min-width:700px){ .hamburger{display:none!important} }
        @media(max-width:699px){ .desktop-nav{display:none!important} }
      `}</style>
    </>
  )
}
