const express = require('express')
const cors = require('cors')
const session = require('express-session')
const path = require('path')
const Database = require('better-sqlite3')
const { v4: uuidv4 } = require('uuid')

const app = express()
const PORT = process.env.PORT || 3001
const OPERATOR_PASSWORD = process.env.OPERATOR_PASSWORD || 'darkaeth3r'

// DB setup
const db = new Database(path.join(__dirname, 'portal.db'))
db.exec(`
  CREATE TABLE IF NOT EXISTS queue_entries (
    id TEXT PRIMARY KEY,
    gamertag TEXT NOT NULL,
    platform TEXT NOT NULL,
    map TEXT NOT NULL,
    service TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    discord TEXT,
    notes TEXT,
    preferred_time TEXT,
    status TEXT DEFAULT 'waiting',
    created_at INTEGER DEFAULT (strftime('%s','now')),
    updated_at INTEGER DEFAULT (strftime('%s','now'))
  );
  CREATE TABLE IF NOT EXISTS completed_runs (
    id TEXT PRIMARY KEY,
    gamertag TEXT NOT NULL,
    service TEXT NOT NULL,
    map TEXT NOT NULL,
    notes TEXT,
    completed_at INTEGER DEFAULT (strftime('%s','now'))
  );
`)

app.use(cors({ origin: true, credentials: true }))
app.use(express.json())
app.use(session({
  secret: process.env.SESSION_SECRET || 'bo7_dark_aether_secret_2024',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}))

// Serve static build in production
app.use(express.static(path.join(__dirname, '../dist')))

// ── PUBLIC ROUTES ─────────────────────────────────────────

// Get live queue (public - no sensitive info)
app.get('/api/queue', (req, res) => {
  const rows = db.prepare(`
    SELECT id, gamertag, service, map, difficulty, status, created_at
    FROM queue_entries
    WHERE status IN ('waiting','ready','in_progress')
    ORDER BY created_at ASC
  `).all()
  res.json(rows)
})

// Get stats
app.get('/api/stats', (req, res) => {
  const total = db.prepare(`SELECT COUNT(*) as n FROM queue_entries`).get().n
  const completed = db.prepare(`SELECT COUNT(*) as n FROM completed_runs`).get().n
  const inQueue = db.prepare(`SELECT COUNT(*) as n FROM queue_entries WHERE status IN ('waiting','ready','in_progress')`).get().n
  res.json({ total, completed, inQueue })
})

// Join queue
app.post('/api/queue', (req, res) => {
  const { gamertag, platform, map, service, difficulty, discord, notes, preferred_time } = req.body
  if (!gamertag || !platform || !map || !service || !difficulty) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  // Check for duplicate active entry
  const existing = db.prepare(`SELECT id FROM queue_entries WHERE gamertag = ? AND status IN ('waiting','ready','in_progress')`).get(gamertag)
  if (existing) return res.status(409).json({ error: 'You already have an active queue entry' })

  const id = uuidv4()
  db.prepare(`INSERT INTO queue_entries (id, gamertag, platform, map, service, difficulty, discord, notes, preferred_time)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(id, gamertag, platform, map, service, difficulty, discord || null, notes || null, preferred_time || null)
  res.json({ id, message: 'Joined queue successfully' })
})

// ── OPERATOR AUTH ─────────────────────────────────────────

app.post('/api/operator/login', (req, res) => {
  const { password } = req.body
  if (password === OPERATOR_PASSWORD) {
    req.session.isOperator = true
    res.json({ ok: true })
  } else {
    res.status(401).json({ error: 'Invalid password' })
  }
})

app.post('/api/operator/logout', (req, res) => {
  req.session.destroy()
  res.json({ ok: true })
})

app.get('/api/operator/check', (req, res) => {
  res.json({ isOperator: !!req.session.isOperator })
})

// ── OPERATOR PROTECTED ROUTES ─────────────────────────────

function requireOperator(req, res, next) {
  if (!req.session.isOperator) return res.status(401).json({ error: 'Unauthorized' })
  next()
}

// Full queue with all details
app.get('/api/operator/queue', requireOperator, (req, res) => {
  const rows = db.prepare(`SELECT * FROM queue_entries ORDER BY created_at ASC`).all()
  res.json(rows)
})

// Update entry status
app.patch('/api/operator/queue/:id', requireOperator, (req, res) => {
  const { status } = req.body
  const allowed = ['waiting', 'ready', 'in_progress', 'completed', 'cancelled']
  if (!allowed.includes(status)) return res.status(400).json({ error: 'Invalid status' })

  const entry = db.prepare(`SELECT * FROM queue_entries WHERE id = ?`).get(req.params.id)
  if (!entry) return res.status(404).json({ error: 'Not found' })

  if (status === 'completed') {
    db.prepare(`INSERT INTO completed_runs (id, gamertag, service, map, notes) VALUES (?,?,?,?,?)`).run(
      uuidv4(), entry.gamertag, entry.service, entry.map, entry.notes
    )
  }

  db.prepare(`UPDATE queue_entries SET status = ?, updated_at = strftime('%s','now') WHERE id = ?`).run(status, req.params.id)
  res.json({ ok: true })
})

// Delete entry
app.delete('/api/operator/queue/:id', requireOperator, (req, res) => {
  db.prepare(`DELETE FROM queue_entries WHERE id = ?`).run(req.params.id)
  res.json({ ok: true })
})

// Completed runs log
app.get('/api/operator/completed', requireOperator, (req, res) => {
  const rows = db.prepare(`SELECT * FROM completed_runs ORDER BY completed_at DESC LIMIT 50`).all()
  res.json(rows)
})

// SPA fallback
app.get('*', (req, res) => {
  const distPath = path.join(__dirname, '../dist/index.html')
  const fs = require('fs')
  if (fs.existsSync(distPath)) {
    res.sendFile(distPath)
  } else {
    res.status(200).send('Run `npm run build` first')
  }
})

app.listen(PORT, () => {
  console.log(`BO7 Portal running on http://localhost:${PORT}`)
  console.log(`Operator password: ${OPERATOR_PASSWORD}`)
})
