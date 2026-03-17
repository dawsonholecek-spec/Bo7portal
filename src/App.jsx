import React, { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Toast from './components/Toast'
import Home from './pages/Home'
import Queue from './pages/Queue'
import About from './pages/About'
import Operator from './pages/Operator'

export default function App() {
  const [toast, setToast] = useState({ msg: '', show: false })
  const [operatorOnline, setOperatorOnline] = useState(true)
  const [queueData, setQueueData] = useState([])
  const [stats, setStats] = useState({ total: 247, completed: 241, inQueue: 0 })

  const showToast = (msg) => {
    setToast({ msg, show: true })
    setTimeout(() => setToast(t => ({ ...t, show: false })), 3800)
  }

  const fetchQueue = async () => {
    try {
      const r = await fetch('/api/queue')
      if (r.ok) setQueueData(await r.json())
    } catch { /* offline – use demo data */ }
  }

  const fetchStats = async () => {
    try {
      const r = await fetch('/api/stats')
      if (r.ok) {
        const s = await r.json()
        setStats(prev => ({ ...prev, ...s, total: (s.completed || 0) + 247 }))
      }
    } catch {}
  }

  useEffect(() => {
    fetchQueue()
    fetchStats()
    const iv = setInterval(() => { fetchQueue(); fetchStats() }, 15000)
    return () => clearInterval(iv)
  }, [])

  const ctx = { showToast, operatorOnline, setOperatorOnline, queueData, setQueueData, stats, fetchQueue, fetchStats }

  return (
    <>
      <Nav operatorOnline={operatorOnline} />
      <Routes>
        <Route path="/"         element={<Home {...ctx} />} />
        <Route path="/queue"    element={<Queue {...ctx} />} />
        <Route path="/about"    element={<About />} />
        <Route path="/operator" element={<Operator {...ctx} />} />
      </Routes>
      <Toast msg={toast.msg} show={toast.show} />
    </>
  )
}
