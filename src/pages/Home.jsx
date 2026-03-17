import React from 'react'
import { useNavigate } from 'react-router-dom'

const SERVICES = [
  { icon: '🥚', name: 'Easter Egg Run', badge: 'MOST REQUESTED', badgeColor: 'orange', desc: 'Full main quest on any map. Guided live, start to finish.', features: ['All 4 maps covered', 'Real-time callouts', 'Normal / Hard / Nightmare', 'Solo & co-op'] },
  { icon: '🔮', name: 'Relic Unlocks', badge: 'POPULAR', badgeColor: 'green', desc: 'Target any relic tier with optimized routing.', features: ['All relic tiers', 'Efficient routes', 'Paired with EE if needed'] },
  { icon: '🎨', name: 'Camo Grind', badge: 'CAMO FOCUSED', badgeColor: 'blue', desc: 'Weapon camo challenges cleared fast. Any class.', features: ['Any weapon class', 'Gold / Diamond / Dark Matter', 'High-round spawn farming'] },
  { icon: '⚡', name: 'Power Carry', badge: null, badgeColor: null, desc: 'Fast round carry for XP and seasonal challenges.', features: ['High-round sessions', 'Battle pass XP', 'Challenge farming'] },
  { icon: '🌀', name: 'DA Bundle', badge: null, badgeColor: null, desc: 'EE + Relics + Camo in one extended session block.', features: ['All-in-one', 'Best value', 'Scheduled session'] },
]

const STEPS = [
  { n: '01', icon: '📋', title: 'Configure Your Run', text: 'Pick service, map, difficulty and drop notes for the operator. 2 minutes.' },
  { n: '02', icon: '⏳', title: 'Join the Queue', text: 'Your run is pre-configured. No sitting in a member list guessing what to do next.' },
  { n: '03', icon: '📡', title: 'Operator Reaches Out', text: 'When it\'s your turn, the operator contacts you. Context already loaded from your booking.' },
  { n: '04', icon: '🏆', title: 'Run It, Finish It', text: 'Drop in, follow the guidance. No mid-run chaos. Just completion.' },
]

export default function Home({ stats, operatorOnline }) {
  const nav = useNavigate()

  const badgeStyle = (color) => {
    const map = { orange: ['var(--orange-d)', 'var(--orange)', 'rgba(232,98,26,.3)'], green: ['rgba(62,207,142,.1)', 'var(--green)', 'rgba(62,207,142,.25)'], blue: ['rgba(78,158,255,.1)', 'var(--blue)', 'rgba(78,158,255,.25)'] }
    const [bg, col, bord] = map[color] || map.orange
    return { background: bg, color: col, border: `1px solid ${bord}`, fontFamily: 'var(--fm)', fontSize: '9px', letterSpacing: '1.5px', padding: '3px 10px', borderRadius: '3px', display: 'inline-block', marginBottom: '16px' }
  }

  return (
    <div style={{ paddingTop: '60px' }}>
      {/* HERO */}
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '80px 24px 60px', textAlign: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 50% at 50% 30%, rgba(232,98,26,0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 30% at 20% 80%, rgba(78,158,255,0.04) 0%, transparent 60%)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', backgroundSize: '60px 60px', WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 0%, transparent 75%)' }} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="animate-fade-up" style={{ fontFamily: 'var(--fm)', fontSize: '11px', letterSpacing: '3px', color: 'var(--orange)', border: '1px solid rgba(232,98,26,.3)', background: 'var(--orange-d)', padding: '5px 16px', borderRadius: '3px', marginBottom: '28px', display: 'inline-block' }}>BO7 ZOMBIES · PROFESSIONAL SERVICES</div>
          <h1 className="animate-fade-up-1" style={{ fontFamily: 'var(--fh)', fontSize: 'clamp(42px,8vw,88px)', fontWeight: 700, lineHeight: .95, letterSpacing: '-1px', marginBottom: '10px' }}>ENTER THE<br /><span style={{ color: 'var(--orange)' }}>DARK AETHER</span></h1>
          <p className="animate-fade-up-2" style={{ fontSize: 'clamp(15px,2.5vw,19px)', color: 'var(--muted2)', fontWeight: 300, maxWidth: '560px', margin: '0 auto 44px', lineHeight: 1.6 }}>Easter Eggs. Relics. Camos. Carries. One expert operator — fully guided runs so you actually finish what you started.</p>
          <div className="animate-fade-up-3" style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => nav('/queue')} style={{ padding: '14px 32px', borderRadius: '7px', fontFamily: 'var(--fh)', fontSize: '17px', fontWeight: 600, letterSpacing: '.5px', background: 'var(--orange)', color: '#fff', border: 'none' }}>BOOK A SESSION</button>
            <button onClick={() => nav('/about')} style={{ padding: '14px 32px', borderRadius: '7px', fontFamily: 'var(--fh)', fontSize: '17px', fontWeight: 600, letterSpacing: '.5px', background: 'transparent', color: 'var(--text)', border: '1px solid var(--border3)' }}>HOW IT WORKS</button>
          </div>
          <div className="animate-fade-up-4" style={{ display: 'flex', gap: '40px', marginTop: '72px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              [stats.total + '', 'RUNS DONE'],
              ['100%', 'COMPLETION RATE'],
              [stats.inQueue + '', 'IN QUEUE NOW'],
              ['4', 'MAPS COVERED'],
            ].map(([n, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--fh)', fontSize: '32px', fontWeight: 700, color: 'var(--orange)' }}>{n}</div>
                <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1.5px', marginTop: '2px' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <div style={{ background: 'var(--s1)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '80px 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', letterSpacing: '3px', color: 'var(--orange)', marginBottom: '14px' }}>WHAT WE DO</div>
            <h2 style={{ fontFamily: 'var(--fh)', fontSize: 'clamp(28px,4vw,46px)', fontWeight: 700, marginBottom: '14px' }}>Services Available</h2>
            <p style={{ fontSize: '16px', color: 'var(--muted2)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.65, fontWeight: 300 }}>Every run is guided start to finish. You play, the operator leads. No confusion, no getting stuck.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '16px' }}>
            {SERVICES.map((s, i) => (
              <div key={s.name} style={{ background: i === 0 ? 'linear-gradient(160deg,var(--s2),var(--s1))' : 'var(--s1)', border: `1px solid ${i === 0 ? 'rgba(232,98,26,.35)' : 'var(--border)'}`, borderRadius: '12px', padding: '28px 24px' }}>
                {s.badge && <div style={badgeStyle(s.badgeColor)}>{s.badge}</div>}
                <div style={{ fontSize: '28px', marginBottom: '14px' }}>{s.icon}</div>
                <div style={{ fontFamily: 'var(--fh)', fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>{s.name}</div>
                <p style={{ fontSize: '13px', color: 'var(--muted2)', lineHeight: 1.6, marginBottom: '20px', fontWeight: 300 }}>{s.desc}</p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '24px' }}>
                  {s.features.map(f => <li key={f} style={{ fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--muted2)', paddingLeft: '16px', position: 'relative' }}><span style={{ position: 'absolute', left: 0, color: 'var(--orange)' }}>›</span>{f}</li>)}
                </ul>
                <button onClick={() => nav('/queue')} style={{ width: '100%', padding: '10px', background: 'transparent', border: '1px solid var(--border3)', borderRadius: '6px', color: 'var(--text)', fontFamily: 'var(--fh)', fontSize: '14px', fontWeight: 600, letterSpacing: '.5px' }}>
                  Book {s.name.split(' ')[0]} Run
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '80px 32px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', letterSpacing: '3px', color: 'var(--orange)', marginBottom: '14px' }}>THE PROCESS</div>
            <h2 style={{ fontFamily: 'var(--fh)', fontSize: 'clamp(28px,4vw,46px)', fontWeight: 700 }}>How It Works</h2>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--s1)' }}>
          {STEPS.map((st, i) => (
            <div key={st.n} style={{ padding: '40px 28px', borderRight: i < STEPS.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--orange)', letterSpacing: '2px', marginBottom: '16px' }}>STEP {st.n}</div>
              <div style={{ fontSize: '26px', marginBottom: '14px' }}>{st.icon}</div>
              <div style={{ fontFamily: 'var(--fh)', fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>{st.title}</div>
              <p style={{ fontSize: '13px', color: 'var(--muted2)', lineHeight: 1.65, fontWeight: 300 }}>{st.text}</p>
            </div>
          ))}
        </div>
      </div>

      <footer style={{ background: 'var(--s1)', borderTop: '1px solid var(--border)', padding: '32px', textAlign: 'center', fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--muted)', letterSpacing: '1px' }}>
        <p>Dark Aether Services · BO7 Zombies Community · <span style={{ color: 'var(--muted2)', cursor: 'pointer' }} onClick={() => nav('/operator')}>Operator Access</span></p>
        <p style={{ marginTop: '8px', fontSize: '10px' }}>Not affiliated with Activision or Treyarch.</p>
      </footer>
    </div>
  )
}
