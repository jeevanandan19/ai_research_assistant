/**
 * Flask Proxy Service
 * All AI heavy-lifting (embeddings, FAISS, LLM) runs in Flask.
 * This service forwards requests and normalises responses.
 */
const axios    = require('axios');
const FormData = require('form-data');
const fs       = require('fs');

const FLASK_URL = process.env.FLASK_API_URL || 'http://localhost:5000';

const client = axios.create({
  baseURL: FLASK_URL,
  timeout: 300000, // 5 min — LLM calls can be slow
});

// ── JSON POST ──────────────────────────────────────────────────
async function flaskPost(path, body) {
  try {
    const { data } = await client.post(path, body);
    return data;
  } catch (err) {
    const msg = err.response?.data?.error || err.message;
    throw new Error(msg);
  }
}

// ── JSON GET ───────────────────────────────────────────────────
async function flaskGet(path, params = {}) {
  try {
    const { data } = await client.get(path, { params });
    return data;
  } catch (err) {
    const msg = err.response?.data?.error || err.message;
    throw new Error(msg);
  }
}

// ── Multipart upload (PDF file) ────────────────────────────────
async function flaskUploadFile(filePath, originalName) {
  const form = new FormData();
  form.append('file', fs.createReadStream(filePath), { filename: originalName });
  try {
    const { data } = await client.post('/api/upload', form, {
      headers: form.getHeaders(),
    });
    return data;
  } catch (err) {
    const msg = err.response?.data?.error || err.message;
    throw new Error(msg);
  }
}

// ── Binary download (PDF / JSON export) ───────────────────────
async function flaskDownload(path, body) {
  try {
    const resp = await client.post(path, body, { responseType: 'arraybuffer' });
    return {
      data:        resp.data,
      contentType: resp.headers['content-type'],
      disposition: resp.headers['content-disposition'],
    };
  } catch (err) {
    const msg = err.response?.data?.error || err.message;
    throw new Error(msg);
  }
}

module.exports = { flaskPost, flaskGet, flaskUploadFile, flaskDownload };
