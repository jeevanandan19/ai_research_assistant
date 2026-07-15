import { useState, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import toast from 'react-hot-toast'
import { uploadPDF } from '../services/api'

const STEPS = [
  'Uploading & validating PDF…',
  'Extracting text from pages…',
  'Splitting into chunks…',
  'Generating embeddings…',
  'Indexing in FAISS…',
  'Finalising…',
]

export default function UploadPage() {
  const navigate = useNavigate()
  const [file,      setFile]     = useState(null)
  const [uploading, setUploading]= useState(false)
  const [progress,  setProgress] = useState(0)
  const [stepIdx,   setStepIdx]  = useState(0)
  const [error,     setError]    = useState('')

  const onDrop = useCallback(accepted => {
    setError('')
    const f = accepted[0]
    if (!f) return
    if (f.size > 50 * 1024 * 1024) { setError('File too large. Max 50 MB.'); return }
    setFile(f)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    disabled: uploading,
  })

  const handleUpload = async () => {
    if (!file) return
    setUploading(true); setError(''); setProgress(0); setStepIdx(0)

    // Animate steps in parallel with real upload
    const stepTimer = setInterval(() => {
      setStepIdx(i => { if (i < STEPS.length - 1) return i + 1; clearInterval(stepTimer); return i })
      setProgress(p => Math.min(p + 16, 94))
    }, 1500)

    try {
      const data = await uploadPDF(file, pct => setProgress(Math.min(pct, 94)))
      clearInterval(stepTimer)
      if (data.success) {
        setProgress(100)
        sessionStorage.setItem('session_id', data.session_id)
        sessionStorage.setItem('doc_metadata', JSON.stringify(data.metadata))
        toast.success('PDF processed successfully!')
        setTimeout(() => navigate('/dashboard'), 800)
      } else {
        setError(data.error || 'Upload failed.')
        setUploading(false)
      }
    } catch (err) {
      clearInterval(stepTimer)
      setError(err.response?.data?.error || err.message || 'Upload failed.')
      setUploading(false)
    }
  }

  return (
    <div className="app-page">
      <nav className="glass-nav">
        <div className="nav-inner">
          <Link to="/" className="nav-brand"><i className="fas fa-brain" /> ResearchAI</Link>
          <div className="nav-actions">
            <Link to="/" className="btn-outline-sm"><i className="fas fa-home" /> Home</Link>
          </div>
        </div>
      </nav>

      <div className="page-center">
        <div className="upload-container">
          <div className="page-icon"><i className="fas fa-file-upload" /></div>
          <h2 className="page-title">Upload Research Paper</h2>
          <p className="page-subtitle">Upload a PDF to begin AI-powered analysis</p>

          <div className="glass-card">
            {/* Drop Zone */}
            {!file && !uploading && (
              <div {...getRootProps()} className={`drop-zone ${isDragActive ? 'dragover' : ''}`}>
                <input {...getInputProps()} />
                <i className="fas fa-cloud-upload-alt drop-icon" />
                <h5>Drag &amp; Drop your PDF here</h5>
                <p className="text-muted-sm">or click to browse</p>
                <span className="btn-primary-sm" style={{ cursor: 'pointer' }}>
                  <i className="fas fa-folder-open" /> Browse Files
                </span>
                <p className="text-muted-xs">PDF files up to 50 MB</p>
              </div>
            )}

            {/* File Preview */}
            {file && !uploading && (
              <div className="file-preview">
                <div className="file-icon-wrap"><i className="fas fa-file-pdf" /></div>
                <div className="file-meta">
                  <div className="file-name">{file.name}</div>
                  <div className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                </div>
                <button className="btn-danger-sm" onClick={() => setFile(null)}>
                  <i className="fas fa-times" />
                </button>
              </div>
            )}

            {/* Upload Progress */}
            {uploading && (
              <div className="upload-progress">
                <div className="progress-header">
                  <span className="progress-label">{STEPS[stepIdx]}</span>
                  <span className="progress-pct">{progress}%</span>
                </div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                </div>
                <div className="progress-steps">
                  {STEPS.map((s, i) => (
                    <div key={i} className={`progress-step ${i <= stepIdx ? 'active' : ''}`}>
                      <i className={`fas ${i < stepIdx ? 'fa-check-circle' : i === stepIdx ? 'fa-circle-notch fa-spin' : 'fa-circle'}`} />
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="error-alert">
                <i className="fas fa-exclamation-circle" /> {error}
              </div>
            )}

            {/* Upload Button */}
            {!uploading && (
              <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                <button className="btn-primary-lg" onClick={handleUpload} disabled={!file}>
                  <i className="fas fa-rocket" /> Analyse Paper
                </button>
              </div>
            )}
          </div>

          {/* Mini feature list */}
          <div className="mini-features">
            {[['fa-align-left','success','Structured Summary'],['fa-tags','warning','Keyword Extraction'],
              ['fa-comments','primary','Intelligent Q&A (RAG)'],['fa-lightbulb','info','Key Insights']].map(([icon, col, label]) => (
              <div key={label} className="mini-feature">
                <i className={`fas ${icon} color-${col}`} /> {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
