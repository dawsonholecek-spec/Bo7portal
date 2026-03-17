import React, { useState, useEffect } from 'react'

const inp = { background: 'var(--bg)', border: '1px solid var(--border2)', borderRadius: '7px', padding: '10px 14px', color: 'var(--text)', fontFamily: 'var(--fb)', fontSize: '14px', outline: 'none', width: '100%' }

export default function Operator({ showToast, operatorOnline, setOperatorOnline, fetchQueue, fetchStats, stats }) {
  const [authed, setAuthed] = useState(false)
  const [pin, setPin] = useState('')
  const [loginErr, setLoginErr] = useState('')
  const [queue, setQueue] = useState([])
  const [completed, setCompleted] = useState([])
  const [tab, setTab] = useState('queue')

  const checkAuth = async () => {
    try {
      const r = await fetch('/api/operator/check', { credentials: 'include' })
      const d = await r.json()
      if (d.isOperator) { setAuthed(true); loadDash() }
    } catch {}
  }

  const loadDash = async () => {
    try {
      const [qr, cr] = await Promise.all([
        fetch('/api/operator/queue', { credentials: 'include' }),
        fetch('/api/operator/completed', { credentials: 'include' }),
      ])
      if (qr.ok) setQueue(await qr.json())
      if (cr.ok) setCompleted(await cr.json())
    } catch {}
  }

  useEffect(() => { checkAuth() }, [])

  const login = async () => {
    setLoginErr('')
    try {
      const r = await fetch('/api/operator/login', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pin }) })
      if (r.ok) { setAuthed(true); loadDash() }
      else setLoginErr('Wrong PIN')
    } catch { setLoginErr('Server unreachable') }
  }

  const logout = async () => {
    await fetch('/api/operator/logout', { method: 'POST', credentials: 'include' })
    setAuthed(false); setPin('')
  }

  const updateStatus = async (id, status) => {
    try {
      await fetch(`/api/operator/queue/${id}`, { method: 'PATCH', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) })
      loadDash(); fetchQueue(); fetchStats()
      if (status === 'completed') showToast('Run marked complete ✓')
      if (status === 'in_progress') showToast('Session started — good luck!')
      if (status === 'cancelled') showToast('Entry cancelled.')
    } catch { showToast('Failed to update status') }
  }

  const deleteEntry = async (id) => {
    await fetch(`/api/operator/queue/${id}`, { method: 'DELETE', credentials: 'include' })
    loadDash(); fetchQueue(); fetchStats()
    showToast('Entry removed.')
  }

  const tagStyle = (type) => {
    const m = {
      svc:  { c: 'var(--orange)', b: 'rgba(232,98,26,.3)',   bg: 'var(--orange-d)' },
      map:  { c: 'var(--blue)',   b: 'rgba(78,158,255,.25)', bg: 'rgba(78,158,255,.08)' },
      diff: { c: 'var(--purple)', b: 'rgba(192,132,252,.25)',bg: 'rgba(192,132,252,.08)' },
      plat: { c: 'var(--muted2)', b: 'var(--border2)',       bg: 'var(--s3)' },
    }[type]
    return { fontFamily: 'var(--fm)', fontSize: '10px', padding: '2px 8px', borderRadius: '3px', border: `1px solid ${m.b}`, color: m.c, background: m.bg }
  }

  const statusBadge = (s) => {
    const m = { waiting: ['var(--orange)', 'rgba(232,98,26,.3)', 'var(--orange-d)', 'WAITING'], ready: ['var(--green)', 'rgba(62,207,142,.3)', 'rgba(62,207,142,.08)', 'READY'], in_progress: ['var(--blue)', 'rgba(78,158,255,.3)', 'rgba(78,158,255,.08)', 'IN PROGRESS'], completed: ['var(--muted)', 'var(--border2)', 'var(--s3)', 'DONE'], cancelled: ['var(--red)', 'rgba(232,69,74,.3)', 'rgba(232,69,74,.08)', 'CANCELLED'] }
    const [c, b, bg, l] = m[s] || m.waiting
    return <span style={{ fontFamily: 'var(--fm)', fontSize: '10px', padding: '3px 10px', borderRadius: '3px', border: `1px solid ${b}`, color: c, background: bg }}>{l}</span>
  }

  const fmtDate = (ts) => new Date(ts * 1000).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })

  const active = queue.filter(q => ['waiting', 'ready', 'in_progress'].includes(q.status))
  const archived = queue.filter(q => ['completed', 'cancelled'].includes(q.status))

  if (!authed) return (
    <div style={{ paddingTop: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div style={{ background: 'var(--s1)', border: '1px solid var(--border)', borderRadius: '12px', padding: '36px 28px', textAlign: 'center', width: '100%', maxWidth: '380px', margin: '0 24px' }}>
        <div style={{ fontSize: '32px', marginBottom: '12px' }}>🔐</div>
        <h2 style={{ fontFamily: 'var(--fh)', fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Operator Access</h2>
        <p style={{ fontSize: '13px', color: 'var(--muted2)', marginBottom: '24px' }}>Enter your operator password to access the dashboard.</p>
        <div style={{ marginBottom: '16px' }}>
          <input type="password" style={inp} value={pin} onChange={e => setPin(e.target.value)} placeholder="Enter password" onKeyDown={e => e.key === 'Enter' && login()} />
        </div>
        {loginErr && <p style={{ fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--red)', marginBottom: '12px' }}>{loginErr}</p>}
        <button onClick={login} style={{ width: '100%', background: 'var(--orange)', color: '#fff', border: 'none', padding: '13px', borderRadius: '7px', fontFamily: 'var(--fh)', fontSize: '16px', fontWeight: 700 }}>ENTER DASHBOARD</button>
        <p style={{ fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--muted)', marginTop: '16px' }}>Default: darkaeth3r · Set OPERATOR_PASSWORD env var to change</p>
      </div>
    </div>
  )

  return (
    <div style={{ paddingTop: '60px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 24px 80px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', letterSpacing: '3px', color: 'var(--orange)', marginBottom: '8px' }}>OPERATOR PANEL</div>
            <h1 style={{ fontFamily: 'var(--fh)', fontSize: 'clamp(24px,4vw,40px)', fontWeight: 700 }}>Session Dashboard</h1>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button onClick={loadDash} style={{ background: 'transparent', border: '1px solid var(--border2)', borderRadius: '6px', padding: '8px 16px', color: 'var(--muted2)', fontFamily: 'var(--fm)', fontSize: '11px' }}>↻ REFRESH</button>
            <button onClick={logout} style={{ background: 'transparent', border: '1px solid rgba(232,69,74,.3)', borderRadius: '6px', padding: '8px 16px', color: 'var(--red)', fontFamily: 'var(--fm)', fontSize: '11px' }}>LOGOUT</button>
          </div>
        </div>

        {/* TOGGLE */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', background: 'var(--s2)', borderRadius: '8px', marginBottom: '20px', border: '1px solid var(--border)' }}>
          <div>
            <div style={{ fontFamily: 'var(--fh)', fontSize: '15px', fontWeight: 600 }}>Accepting Sessions</div>
            <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', color: operatorOnline ? 'var(--green)' : 'var(--red)', marginTop: '2px', letterSpacing: '1px' }}>
              {operatorOnline ? 'ONLINE — QUEUE OPEN' : 'OFFLINE — QUEUE PAUSED'}
            </div>
          </div>
          <button onClick={() => setOperatorOnline(o => !o)} style={{ width: '44px', height: '24px', background: operatorOnline ? 'var(--green)' : 'var(--border3)', borderRadius: '12px', border: 'none', position: 'relative', transition: 'background .2s', flexShrink: 0 }}>
            <span style={{ position: 'absolute', top: '3px', left: operatorOnline ? '23px' : '3px', width: '18px', height: '18px', borderRadius: '50%', background: '#fff', transition: 'left .2s', display: 'block' }} />
          </button>
        </div>

        {/* STATS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '24px' }}>
          {[
            [active.length, 'IN QUEUE'],
            [completed.filter(c => c.completed_at > Date.now() / 1000 - 86400).length, 'RUNS TODAY'],
            [stats.total || 247, 'TOTAL RUNS'],
            ['100%', 'COMPLETION'],
          ].map(([n, l]) => (
            <div key={l} style={{ background: 'var(--s1)', border: '1px solid var(--border)', borderRadius: '8px', padding: '16px 18px' }}>
              <div style={{ fontFamily: 'var(--fh)', fontSize: '28px', fontWeight: 700, color: 'var(--orange)', lineHeight: 1 }}>{n}</div>
              <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--muted)', marginTop: '4px', letterSpacing: '1px' }}>{l}</div>
            </div>
          ))}
        </div>

        {/* TABS */}
        <div style={{ display: 'flex', gap: '0', marginBottom: '16px', borderBottom: '1px solid var(--border)' }}>
          {[['queue', `Active Queue (${active.length})`], ['completed', `History (${completed.length})`]].map(([t, l]) => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: '10px 20px', background: 'transparent', border: 'none', color: tab === t ? 'var(--orange)' : 'var(--muted2)', fontFamily: 'var(--fm)', fontSize: '12px', letterSpacing: '1px', borderBottom: `2px solid ${tab === t ? 'var(--orange)' : 'transparent'}`, marginBottom: '-1px' }}>{l}</button>
          ))}
        </div>

        {tab === 'queue' && (
          <div style={{ background: 'var(--s1)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
            {active.length === 0 ? (
              <div style={{ padding: '48px', textAlign: 'center', color: 'var(--muted)', fontFamily: 'var(--fm)', fontSize: '12px', letterSpacing: '1px' }}>QUEUE EMPTY</div>
            ) : active.map((q, i) => (
              <div key={q.id} style={{ padding: '18px 20px', borderBottom: i < active.length - 1 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'var(--fh)', fontSize: '17px', fontWeight: 600 }}>{q.gamertag}</span>
                    {statusBadge(q.status)}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span style={tagStyle('svc')}>{q.service}</span>
                    <span style={tagStyle('map')}>{q.map}</span>
                    <span style={tagStyle('diff')}>{q.difficulty}</span>
                    <span style={tagStyle('plat')}>{q.platform}</span>
                  </div>
                  {q.notes && <div style={{ fontSize: '12px', color: 'var(--muted2)', fontStyle: 'italic', lineHeight: 1.5, marginBottom: '4px' }}>"{q.notes}"</div>}
                  {q.discord && <div style={{ fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--blue)', marginBottom: '2px' }}>Discord: {q.discord}</div>}
                  {q.preferred_time && <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--muted)' }}>⏰ {q.preferred_time}</div>}
                  <div style={{ fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--muted)', marginTop: '4px' }}>Joined: {fmtDate(q.created_at)}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flexShrink: 0 }}>
                  {q.status === 'waiting' && <button onClick={() => updateStatus(q.id, 'ready')} style={{ padding: '7px 14px', borderRadius: '5px', fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--orange)', border: '1px solid rgba(232,98,26,.3)', background: 'var(--orange-d)', whiteSpace: 'nowrap' }}>ACCEPT</button>}
                  {q.status === 'ready' && <button onClick={() => updateStatus(q.id, 'in_progress')} style={{ padding: '7px 14px', borderRadius: '5px', fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--blue)', border: '1px solid rgba(78,158,255,.3)', background: 'rgba(78,158,255,.08)', whiteSpace: 'nowrap' }}>START</button>}
                  {q.status === 'in_progress' && <button onClick={() => updateStatus(q.id, 'completed')} style={{ padding: '7px 14px', borderRadius: '5px', fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--green)', border: '1px solid rgba(62,207,142,.3)', background: 'rgba(62,207,142,.08)', whiteSpace: 'nowrap' }}>✓ DONE</button>}
                  <button onClick={() => updateStatus(q.id, 'cancelled')} style={{ padding: '7px 14px', borderRadius: '5px', fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--muted2)', border: '1px solid var(--border2)', background: 'transparent', whiteSpace: 'nowrap' }}>CANCEL</button>
                  <button onClick={() => deleteEntry(q.id)} style={{ padding: '7px 14px', borderRadius: '5px', fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--red)', border: '1px solid rgba(232,69,74,.25)', background: 'transparent', whiteSpace: 'nowrap' }}>DELETE</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'completed' && (
          <div style={{ background: 'var(--s1)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
            {completed.length === 0 ? (
              <div style={{ padding: '48px', textAlign: 'center', color: 'var(--muted)', fontFamily: 'var(--fm)', fontSize: '12px', letterSpacing: '1px' }}>NO COMPLETED RUNS YET</div>
            ) : completed.map((c, i) => (
              <div key={c.id} style={{ padding: '14px 20px', borderBottom: i < completed.length - 1 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--fh)', fontSize: '15px', fontWeight: 600, flex: 1 }}>{c.gamertag}</span>
                <span style={{ fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--orange)' }}>{c.service}</span>
                <span style={{ fontFamily: 'var(--fm)', fontSize: '11px', color: 'var(--muted)' }}>{c.map}</span>
                <span style={{ fontFamily: 'var(--fm)', fontSize: '10px', color: 'var(--muted)', marginLeft: 'auto' }}>{fmtDate(c.completed_at)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
