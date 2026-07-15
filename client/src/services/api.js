import axios from 'axios'

const api = axios.create({ baseURL: '/api', withCredentials: true })

// ── Upload ────────────────────────────────────────────────────────
export const uploadPDF = (file, onProgress) => {
  const form = new FormData()
  form.append('file', file)
  return api.post('/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: e => onProgress && onProgress(Math.round((e.loaded * 100) / e.total)),
  }).then(r => r.data)
}

// ── Analysis ──────────────────────────────────────────────────────
export const getSummary    = sid => api.post('/summarize',  { session_id: sid }).then(r => r.data)
export const getKeywords   = sid => api.post('/keywords',   { session_id: sid }).then(r => r.data)
export const getInsights   = sid => api.post('/insights',   { session_id: sid }).then(r => r.data)
export const getSessionInfo = sid => api.get('/session-info', { params: { session_id: sid } }).then(r => r.data)

// ── Q&A ───────────────────────────────────────────────────────────
export const askQuestion      = (sid, question) => api.post('/ask',                  { session_id: sid, question }).then(r => r.data)
export const getChatHistory   = sid             => api.get('/chat-history',          { params: { session_id: sid } }).then(r => r.data)
export const clearChatHistory = sid             => api.post('/chat-history/clear',   { session_id: sid }).then(r => r.data)

// ── Downloads ─────────────────────────────────────────────────────
export const downloadSummary  = sid => api.post('/download-summary',  { session_id: sid }, { responseType: 'blob' }).then(r => r)
export const exportKeywords   = sid => api.post('/export-keywords',   { session_id: sid }, { responseType: 'blob' }).then(r => r)
