import React, { useState, useEffect } from 'react'

const SVCS = [
  { icon: '🥚', name: 'Easter Egg', sub: 'FULL QUEST' },
  { icon: '🔮', name: 'Relic Run', sub: 'TIER UNLOCK' },
  { icon: '🎨', name: 'Camo Grind', sub: 'WEAPON CAMOS' },
  { icon: '⚡', name: 'Power Carry', sub: 'XP BOOST' },
  { icon: '🌀', name: 'DA Bundle', sub: 'ALL-IN-ONE' },
]
const MAPS = ['Liberty Falls', 'Terminus', 'Citadelle Des Morts', 'The Tomb', "Any / Operator's Choice"]
const PLATFORMS = ['PC (Battle.net)', 'PC (Steam)', 'PlayStation 5', 'Xbox Series X/S']
const DIFFS = [{ label: 'Normal', cls: 'green' }, { label: 'Hard', cls: 'orange' }, { label: 'Nightmare', cls: 'red' }]
const AVATAR_COLORS = ['#E8621A', '#3ecf8e', '#4e9eff', '#c084fc', '#e8454a', '#facc15']

const inp = { background: 'var(--bg)', border: '1px solid var(--border2)', borderRadius: '7px', padding: '10px 14px', color: 'var(--text)', fontFamily: 'var(--fb)', fontSize: '14px', outline: 'none', width: '100%' }
const lbl = { fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }

export default function Queue({ showToast, queueData, fetchQueue }) {
  const [svc, setSvc] = useState('')
  const [diff, setDiff] = useState('')
  const [form, setForm] = useState({ gt: '', plat: '', map: '', discord: '', time: '', notes: '' })
  const [err, setErr] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async () => {
    if (!form.gt) return setErr('⚠ Enter your gamertag')
    if (!svc) return setErr('⚠ Pick a service')
    if (!form.map) return setErr('⚠ Select a map')
    if (!diff) return setErr('⚠ Choose a difficulty')
    setErr(''); setSubmitting(true)
    try {
      const r = await fetch('/api/queue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gamertag: form.gt, platform: form.plat || 'Unknown', map: form.map, service: svc, difficulty: diff, discord: form.discord, notes: form.notes, preferred_time: form.time }),
      })
      const data = await r.json()
      if (!r.ok) { setErr('⚠ ' + data.error); setSubmitting(false); return }
      showToast("You're in the queue! Operator will reach out when it's your turn.")
      setForm({ gt: '', plat: '', map: '', discord: '', time: '', notes: '' })
      setSvc(''); setDiff('')
      fetchQueue()
    } catch {
      showToast('Could not reach server — try again shortly.')
    }
    setSubmitting(false)
  }

  const statusStyle = (s) => {
    const map = { ready: ['var(--green)', 'rgba(62,207,142,.1)', 'rgba(62,207,142,.3)', 'READY'], waiting: ['var(--orange)', 'var(--orange-d)', 'rgba(232,98,26,.3)', 'WAITING'], in_progress: ['var(--blue)', 'rgba(78,158,255,.08)', 'rgba(78,158,255,.25)', 'IN PROGRESS'] }
    const [col, bg, bord, label] = map[s] || map.waiting
    return { style: { color: col, background: bg, border: `1px solid ${bord}`, fontFamily: 'var(--fm)', fontSize: '10px', padding: '4px 10px', borderRadius: '3px', letterSpacing: '.5px' }, label }
  }

  const card = { background: 'var(--s1)', border: '1px solid var(--border)', borderRadius: '12px', padding: '28px 24px', marginBottom: '20px' }
  const secTitle = { fontFamily: 'var(--fh)', fontSize: '16px', fontWeight: 600, marginBottom: '18px', paddingBottom: '12px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '10px' }
  const numBadge = { width: '22px', height: '22px', background: 'var(--orange-d)', border: '1px solid rgba(232,98,26,.35)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--orange)', flexShrink: 0 }

  return (
    <div style={{ paddingTop: '60px' }}>
      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '40px 24px 80px' }}>
        <div style={{ paddingBottom: '36px', borderBottom: '1px solid var(--border)', marginBottom: '36px' }}>
          <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', letterSpacing: '3px', color: 'var(--orange)', marginBottom: '10px' }}>BOOK A SESSION</div>
          <h1 style={{ fontFamily: 'var(--fh)', fontSize: 'clamp(28px,5vw,46px)', fontWeight: 700, marginBottom: '8px' }}>Join the Queue</h1>
          <p style={{ fontSize: '15px', color: 'var(--muted2)', fontWeight: 300, lineHeight: 1.6 }}>Configure your run below. You'll be added to the live queue — operator picks you up when it's your turn. No Discord required to get started.</p>
        </div>

        {/* SERVICE SELECT */}
        <div style={card}>
          <div style={secTitle}><div style={numBadge}>1</div> Select Service</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '10px' }}>
            {SVCS.map(s => (
              <div key={s.name} onClick={() => setSvc(s.name)} style={{ background: svc === s.name ? 'var(--orange-g)' : 'var(--bg)', border: `1px solid ${svc === s.name ? 'var(--orange)' : 'var(--border2)'}`, borderRadius: '8px', padding: '14px 12px', cursor: 'pointer', textAlign: 'center', position: 'relative', userSelect: 'none' }}>
                {svc === s.name && <span style={{ position: 'absolute', top: '6px', right: '8px', fontSize: '10px', color: 'var(--orange)', fontFamily: 'var(--fm)' }}>✓</span>}
                <div style={{ fontSize: '22px', marginBottom: '8px' }}>{s.icon}</div>
                <div style={{ fontFamily: 'var(--fh)', fontSize: '13px', fontWeight: 600, marginBottom: '2px' }}>{s.name}</div>
                <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--muted)' }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* YOUR DETAILS */}
        <div style={card}>
          <div style={secTitle}><div style={numBadge}>2</div> Your Details</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div><label style={lbl}>Gamertag / Username</label><input style={inp} value={form.gt} onChange={set('gt')} placeholder="e.g. NightmareSlayer99" /></div>
            <div>
              <label style={lbl}>Platform</label>
              <select style={{ ...inp, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236e6c63' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', WebkitAppearance: 'none', paddingRight: '36px' }} value={form.plat} onChange={set('plat')}>
                <option value="">Select platform...</option>
                {PLATFORMS.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={lbl}>Map</label>
              <select style={{ ...inp, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236e6c63' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', WebkitAppearance: 'none', paddingRight: '36px' }} value={form.map} onChange={set('map')}>
                <option value="">Choose map...</option>
                {MAPS.map(m => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label style={lbl}>Difficulty</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {DIFFS.map(d => {
                  const active = diff === d.label
                  const colors = { green: 'var(--green)', orange: 'var(--orange)', red: 'var(--red)' }
                  const bgColors = { green: 'rgba(62,207,142,.08)', orange: 'var(--orange-d)', red: 'rgba(232,69,74,.08)' }
                  return (
                    <button key={d.label} onClick={() => setDiff(d.label)} style={{ flex: 1, padding: '10px 6px', background: active ? bgColors[d.cls] : 'var(--bg)', border: `1px solid ${active ? colors[d.cls] : 'var(--border2)'}`, borderRadius: '6px', color: active ? colors[d.cls] : 'var(--muted2)', fontFamily: 'var(--fm)', fontSize: '11px', letterSpacing: '.5px' }}>
                      {d.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div><label style={lbl}>Discord Tag (optional)</label><input style={inp} value={form.discord} onChange={set('discord')} placeholder="e.g. username or user#0001" /></div>
            <div><label style={lbl}>Preferred Time / Timezone</label><input style={inp} value={form.time} onChange={set('time')} placeholder="e.g. Tonight 8PM CET" /></div>
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={lbl}>Notes for Operator</label>
            <textarea style={{ ...inp, resize: 'vertical', minHeight: '80px', fontSize: '13px', lineHeight: 1.6 }} value={form.notes} onChange={set('notes')} placeholder="e.g. Need Citadelle EE, already done steps 1–3. Have mic. Available weekday evenings CET." />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button onClick={submit} disabled={submitting} style={{ background: 'var(--orange)', color: '#fff', border: 'none', padding: '13px 32px', borderRadius: '7px', fontFamily: 'var(--fh)', fontSize: '16px', fontWeight: 700, letterSpacing: '.5px', opacity: submitting ? .6 : 1 }}>
              {submitting ? 'JOINING...' : 'JOIN QUEUE'}
            </button>
            <button onClick={() => { setForm({ gt: '', plat: '', map: '', discord: '', time: '', notes: '' }); setSvc(''); setDiff(''); setErr('') }} style={{ background: 'transparent', color: 'var(--muted2)', border: '1px solid var(--border2)', borderRadius: '7px', padding: '13px 20px', fontFamily: 'var(--fh)', fontSize: '15px' }}>Clear</button>
            {err && <span style={{ fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--red)' }}>{err}</span>}
          </div>
        </div>

        {/* LIVE QUEUE */}
        <div style={{ background: 'var(--s1)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
          <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: 'var(--fh)', fontSize: '16px', fontWeight: 600 }}>Live Queue</div>
            <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '1px' }}>{queueData.length} WAITING</div>
          </div>
          <div>
            {queueData.length === 0 ? (
              <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--muted)', fontFamily: 'var(--fm)', fontSize: '12px', letterSpacing: '1px' }}>QUEUE EMPTY — BE FIRST TO BOOK</div>
            ) : queueData.map((q, i) => {
              const c = AVATAR_COLORS[i % AVATAR_COLORS.length]
              const init = (q.gamertag || '??').slice(0, 2).toUpperCase()
              const { style: ss, label } = statusStyle(q.status)
              return (
                <div key={q.id} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 24px', borderBottom: i < queueData.length - 1 ? '1px solid var(--border)' : 'none', animation: 'qIn .35s ease both' }}>
                  <div style={{ fontFamily: 'var(--fm)', fontSize: '13px', color: 'var(--orange)', width: '28px', flexShrink: 0 }}>#{i + 1}</div>
                  <div style={{ width: '36px', height: '36px', borderRadius: '6px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--fh)', fontSize: '13px', fontWeight: 700, background: c + '22', border: `1px solid ${c}55`, color: c }}>{init}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 500, fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{q.gamertag}</div>
                    <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--muted)', marginTop: '2px' }}>{q.service} · {q.map} · {q.difficulty}</div>
                  </div>
                  <div style={ss}>{label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
