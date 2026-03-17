import React, { useState } from 'react'

const FAQS = [
  { q: 'Do I need to be good at zombies?', a: 'Not at all. These sessions are for players who want to complete content, not compete. The operator carries the knowledge — you just need to be in the game and responsive.' },
  { q: 'Do I need a microphone?', a: 'For Easter Egg runs: yes, strongly recommended. Real-time callouts during boss fights and puzzle steps make a huge difference. For camo grinds and carries: not required, text chat is fine.' },
  { q: 'How long does an EE run take?', a: 'Roughly 60–120 minutes depending on map and difficulty. Citadelle on Nightmare is on the longer end. Liberty Falls Normal is often under 90 minutes with an experienced operator.' },
  { q: "What if I've already started the easter egg?", a: "Put it in the notes when you book. The operator can pick up from wherever you're at — just include which steps you've completed." },
  { q: 'Is this free?', a: "This portal is community-based. Reach out to the operator directly via Discord for any arrangement details — sessions are not sold through this site." },
]

export default function About() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div style={{ paddingTop: '60px' }}>
      <div style={{ maxWidth: '780px', margin: '0 auto', padding: '60px 24px 80px' }}>
        <div style={{ textAlign: 'center', paddingBottom: '60px', borderBottom: '1px solid var(--border)', marginBottom: '60px' }}>
          <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', letterSpacing: '3px', color: 'var(--orange)', marginBottom: '14px' }}>ABOUT THIS SERVICE</div>
          <h1 style={{ fontFamily: 'var(--fh)', fontSize: 'clamp(28px,5vw,52px)', fontWeight: 700, marginBottom: '16px' }}>Why This Exists</h1>
          <p style={{ fontSize: '17px', color: 'var(--muted2)', lineHeight: 1.7, fontWeight: 300, maxWidth: '580px', margin: '0 auto' }}>BO7 Zombies is one of the most complex and rewarding game modes ever made. Easter eggs, relics, camo grinds — the content is incredible, but without guidance it's a wall that stops most players cold. This portal is here to break it down.</p>
        </div>

        {[
          { label: 'THE OPERATOR', title: 'Someone who actually knows the game', body: "The operator running these sessions has completed every main easter egg, knows every relic route, and has helped dozens of players through content they'd been stuck on for weeks. This isn't boosting — it's guided co-op. You're in the game, doing the run, with someone who's done it a hundred times." },
          { label: 'THE PROBLEM', title: 'Discord isn't built for this', body: "Running a community service out of Discord means players sit in a member list with no idea what to do next. No structure, no way to signal intent before a session starts, no queue. This portal solves that — players configure their run in advance, so when the operator logs in, everyone's already briefed and ready." },
          { label: 'THE RULES', title: 'How sessions work', body: "Book your run, join the queue, wait for the operator to reach out. You'll need a working mic for EE runs — communication mid-fight matters. Carry sessions are more relaxed. The operator sets the pace; your job is to show up, follow the lead, and not rage quit the Dark Aether step." },
        ].map(b => (
          <div key={b.label} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '32px', alignItems: 'start', marginBottom: '48px' }}>
            <div style={{ fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--orange)', letterSpacing: '2px', paddingTop: '4px' }}>{b.label}</div>
            <div>
              <h3 style={{ fontFamily: 'var(--fh)', fontSize: '22px', fontWeight: 600, marginBottom: '12px' }}>{b.title}</h3>
              <p style={{ fontSize: '15px', color: 'var(--muted2)', lineHeight: 1.75, fontWeight: 300 }}>{b.body}</p>
            </div>
          </div>
        ))}

        {/* FAQ */}
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '32px', alignItems: 'start' }}>
          <div style={{ fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--orange)', letterSpacing: '2px', paddingTop: '4px' }}>FAQ</div>
          <div style={{ border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden' }}>
            {FAQS.map((f, i) => (
              <div key={i} style={{ borderBottom: i < FAQS.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', padding: '18px 20px', background: 'transparent', border: 'none', color: 'var(--text)', fontSize: '15px', fontWeight: 500, fontFamily: 'var(--fb)', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                  {f.q}
                  <span style={{ fontFamily: 'var(--fm)', color: openFaq === i ? 'var(--orange)' : 'var(--muted2)', fontSize: '14px', transform: openFaq === i ? 'rotate(90deg)' : 'none', transition: 'transform .2s', flexShrink: 0 }}>›</span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 20px 18px', fontSize: '14px', color: 'var(--muted2)', lineHeight: 1.7 }}>{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer style={{ background: 'var(--s1)', borderTop: '1px solid var(--border)', padding: '32px', textAlign: 'center', fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--muted)', letterSpacing: '1px' }}>
        <p>Dark Aether Services · BO7 Zombies Community</p>
        <p style={{ marginTop: '8px', fontSize: '10px' }}>Not affiliated with Activision or Treyarch.</p>
      </footer>
    </div>
  )
}
