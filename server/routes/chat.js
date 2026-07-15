const express         = require('express');
const router          = express.Router();
const validateSession = require('../middleware/validateSession');
const { flaskPost, flaskGet } = require('../services/flaskProxy');

/** POST /api/ask */
router.post('/ask', validateSession, async (req, res, next) => {
  const { session_id, question } = req.body;
  if (!question?.trim()) {
    return res.status(400).json({ success: false, error: 'Question cannot be empty' });
  }
  try {
    const data = await flaskPost('/api/ask', { session_id, question });
    res.json(data);
  } catch (err) { next(err); }
});

/** GET /api/chat-history */
router.get('/chat-history', async (req, res, next) => {
  const session_id = req.query.session_id;
  try {
    const data = await flaskGet('/api/chat-history', { session_id });
    res.json(data);
  } catch (err) { next(err); }
});

/** POST /api/chat-history/clear */
router.post('/chat-history/clear', validateSession, async (req, res, next) => {
  try {
    const data = await flaskPost('/api/chat-history/clear', { session_id: req.body.session_id });
    res.json(data);
  } catch (err) { next(err); }
});

module.exports = router;
