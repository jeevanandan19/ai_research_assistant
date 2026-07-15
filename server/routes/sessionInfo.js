const express    = require('express');
const router     = express.Router();
const { flaskGet } = require('../services/flaskProxy');

/** GET /api/session-info */
router.get('/session-info', async (req, res, next) => {
  const session_id = req.query.session_id;
  if (!session_id) return res.json({ success: false, has_session: false });
  try {
    const data = await flaskGet('/api/session-info', { session_id });
    res.json(data);
  } catch (err) { next(err); }
});

module.exports = router;
