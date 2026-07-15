/**
 * Middleware — ensures session_id is present in body or query
 */
const validateSession = (req, res, next) => {
  const sid = req.body?.session_id || req.query?.session_id;
  if (!sid) {
    return res.status(400).json({ success: false, error: 'No document loaded. Please upload a PDF first.' });
  }
  next();
};

module.exports = validateSession;
