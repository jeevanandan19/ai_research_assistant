const express          = require('express');
const router           = express.Router();
const validateSession  = require('../middleware/validateSession');
const { flaskPost, flaskDownload } = require('../services/flaskProxy');

/** POST /api/summarize */
router.post('/summarize', validateSession, async (req, res, next) => {
  try {
    const data = await flaskPost('/api/summarize', { session_id: req.body.session_id });
    res.json(data);
  } catch (err) { next(err); }
});

/** POST /api/keywords */
router.post('/keywords', validateSession, async (req, res, next) => {
  try {
    const data = await flaskPost('/api/keywords', { session_id: req.body.session_id });
    res.json(data);
  } catch (err) { next(err); }
});

/** POST /api/insights */
router.post('/insights', validateSession, async (req, res, next) => {
  try {
    const data = await flaskPost('/api/insights', { session_id: req.body.session_id });
    res.json(data);
  } catch (err) { next(err); }
});

/** POST /api/download-summary — streams PDF binary back */
router.post('/download-summary', validateSession, async (req, res, next) => {
  try {
    const { data, contentType, disposition } = await flaskDownload('/api/download-summary', {
      session_id: req.body.session_id,
    });
    res.setHeader('Content-Type', contentType || 'application/pdf');
    res.setHeader('Content-Disposition', disposition || 'attachment; filename="analysis.pdf"');
    res.send(Buffer.from(data));
  } catch (err) { next(err); }
});

/** POST /api/export-keywords — streams JSON binary back */
router.post('/export-keywords', validateSession, async (req, res, next) => {
  try {
    const { data, contentType, disposition } = await flaskDownload('/api/export-keywords', {
      session_id: req.body.session_id,
    });
    res.setHeader('Content-Type', contentType || 'application/json');
    res.setHeader('Content-Disposition', disposition || 'attachment; filename="keywords_export.json"');
    res.send(Buffer.from(data));
  } catch (err) { next(err); }
});

module.exports = router;
