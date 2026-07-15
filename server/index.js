require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const session = require('express-session');

const uploadRoutes      = require('./routes/upload');
const analysisRoutes    = require('./routes/analysis');
const chatRoutes        = require('./routes/chat');
const sessionRoutes     = require('./routes/sessionInfo');

const app  = express();
const PORT = process.env.PORT || 4000;

// ── Middleware ──────────────────────────────────────────────────
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 },
}));

// ── Routes ──────────────────────────────────────────────────────
app.use('/api', uploadRoutes);
app.use('/api', analysisRoutes);
app.use('/api', chatRoutes);
app.use('/api', sessionRoutes);

// ── Health check ────────────────────────────────────────────────
app.get('/health', (req, res) => res.json({ status: 'ok', port: PORT }));

// ── Error handler ───────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('[Error]', err.message);
  res.status(err.status || 500).json({ success: false, error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\n🚀  Express server running on http://localhost:${PORT}`);
  console.log(`🐍  Proxying AI requests to Flask at ${process.env.FLASK_API_URL}`);
});
