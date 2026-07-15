import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import ReactMarkdown from 'react-markdown'
import { useDropzone } from 'react-dropzone'
import {
  getSessionInfo, getSummary, getKeywords, getInsights,
  askQuestion, getChatHistory, clearChatHistory,
  downloadSummary, exportKeywords,
} from '../services/api'
import AiLoader from '../components/AiLoader'
import KeywordCloud from '../components/KeywordCloud'

export default function Dashboard() {
  const navigate = useNavigate()
  const sid = sessionStorage.getItem('session_id') || ''

  const [activeTab,   setActiveTab]   = useState('summary')
  const [sessionData, setSessionData] = useState(null)

  // Summary
  const [summary,     setSummary]     = useState('')
  const [sumLoading,  setSumLoading]  = useState(false)

  // Keywords
  const [keywords,    setKeywords]    = useState(null)
  const [kwLoading,   setKwLoading]   = useState(false)

  // Insights
  const [insights,    setInsights]    = useState(null)
  const [insLoading,  setInsLoading]  = useState(false)

  // Q&A
  const [messages,    setMessages]    = useState([])
  const [question,    setQuestion]    = useState('')
  const [qaLoading,   setQaLoading]   = useState(false)
  const [context,     setContext]     = useState([])
  const chatRef = useRef(null)

  // Load session info on mount
  useEffect(() => {
    if (!sid) { navigate('/upload'); return }
    getSessionInfo(sid)
      .then(d => { if (d.has_session) setSessionData(d); else navigate('/upload') })
      .catch(() => navigate('/upload'))
    getChatHistory(sid).then(d => {
      if (d.history?.length) {
        const msgs = []
        d.history.forEach(h => {
          msgs.push({ role: 'user', text: h.question })
          msgs.push({ role: 'assistant', text: h.answer, sources: h.num_sources })
        })
        setMessages(msgs)
      }
    }).catch(() => {})
  }, [sid])

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [messages, qaLoading])

  // ── Actions ──────────────────────────────────────────────────────

  const handleSummarise = async () => {
    if (summary) return
    setSumLoading(true)
    try {
      const d = await getSummary(sid)
      if (d.success) setSummary(d.summary)
      else toast.error(d.error)
    } catch (e) { toast.error(e.message) }
    setSumLoading(false)
  }

  const handleKeywords = async () => {
    if (keywords) return
    setKwLoading(true)
    try {
      const d = await getKeywords(sid)
      if (d.success) setKeywords(d.keywords)
      else toast.error(d.error)
    } catch (e) { toast.error(e.message) }
    setKwLoading(false)
  }

  const handleInsights = async () => {
    if (insights) return
    setInsLoading(true)
    try {
      const d = await getInsights(sid)
      if (d.success) setInsights(d.insights)
      else toast.error(d.error)
    } catch (e) { toast.error(e.message) }
    setInsLoading(false)
  }

  const handleAsk = async () => {
    const q = question.trim()
    if (!q) return
    setMessages(m => [...m, { role: 'user', text: q }])
    setQuestion('')
    setQaLoading(true)
    try {
      const d = await askQuestion(sid, q)
      if (d.success) {
        setMessages(m => [...m, { role: 'assistant', text: d.answer, sources: d.num_sources }])
        setContext(d.retrieved_context || [])
        setSessionData(s => s ? { ...s, chat_count: (s.chat_count || 0) + 1 } : s)
      } else {
        setMessages(m => [...m, { role: 'assistant', text: d.error || 'An error occurred.' }])
      }
    } catch (e) {
      setMessages(m => [...m, { role: 'assistant', text: `Error: ${e.message}` }])
    }
    setQaLoading(false)
  }

  const handleClearChat = async () => {
    await clearChatHistory(sid).catch(() => {})
    setMessages([]); setContext([])
    setSessionData(s => s ? { ...s, chat_count: 0 } : s)
    toast.success('Chat cleared')
  }

  const handleDownload = async () => {
    try {
      const r = await downloadSummary(sid)
      const url = URL.createObjectURL(r.data)
      const a = document.createElement('a'); a.href = url
      a.download = 'research_analysis.pdf'; a.click()
      URL.revokeObjectURL(url)
    } catch (e) { toast.error('Download failed') }
  }

  const handleExportKw = async () => {
    try {
      const r = await exportKeywords(sid)
      const url = URL.createObjectURL(r.data)
      const a = document.createElement('a'); a.href = url
      a.download = 'keywords_export.json'; a.click()
      URL.revokeObjectURL(url)
    } catch (e) { toast.error('Export failed') }
  }

  const meta = sessionData?.metadata || {}
  const TABS = ['summary', 'keywords', 'qa', 'insights', 'info']
  const TAB_LABELS = { summary: '📄 Summary', keywords: '🏷️ Keywords', qa: '💬 Q&A', insights: '💡 Insights', info: 'ℹ️ Info' }
  const SUGGESTED = ['What is the main contribution?','What methodology was used?','What are the key results?','What datasets were used?']

  return (
    <div className="app-page">
      <nav className="glass-nav">
        <div className="nav-inner">
          <Link to="/" className="nav-brand"><i className="fas fa-brain" /> ResearchAI</Link>
          {sessionData?.filename && (
            <span className="nav-doc-name"><i className="fas fa-file-pdf" /> {sessionData.filename}</span>
          )}
          <div className="nav-actions">
            <Link to="/upload" className="btn-outline-sm"><i className="fas fa-upload" /> New Paper</Link>
            <Link to="/"       className="btn-outline-sm"><i className="fas fa-home" /> Home</Link>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        {/* Stat widgets */}
        <div className="stat-row">
          {[
            { label: 'Pages',    val: meta.total_pages,  grad: 'grad-purple', icon: 'fa-file-alt' },
            { label: 'Chunks',   val: meta.total_chunks, grad: 'grad-blue',   icon: 'fa-puzzle-piece' },
            { label: 'Words',    val: meta.word_count ? Number(meta.word_count).toLocaleString() : '—', grad: 'grad-green', icon: 'fa-font' },
            { label: 'Questions',val: sessionData?.chat_count ?? 0, grad: 'grad-orange', icon: 'fa-comments' },
          ].map(s => (
            <div key={s.label} className="stat-widget">
              <div className={`stat-widget-icon ${s.grad}`}><i className={`fas ${s.icon}`} /></div>
              <div><div className="stat-val">{s.val ?? '—'}</div><div className="stat-label">{s.label}</div></div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="tab-bar">
          {TABS.map(t => (
            <button key={t} className={`tab-btn ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
              {TAB_LABELS[t]}
            </button>
          ))}
        </div>

        {/* ── Summary ──────────────────────────────── */}
        {activeTab === 'summary' && (
          <div className="tab-panel">
            <div className="panel-header">
              <h6><i className="fas fa-align-left" /> Research Paper Summary</h6>
              <div className="panel-actions">
                <button className="btn-primary-sm" onClick={handleSummarise} disabled={sumLoading}>
                  <i className="fas fa-magic" /> {summary ? 'Regenerate' : 'Generate'}
                </button>
                {summary && (
                  <button className="btn-success-sm" onClick={handleDownload}>
                    <i className="fas fa-download" /> Download PDF
                  </button>
                )}
              </div>
            </div>
            <div className="panel-body">
              {sumLoading ? <AiLoader text="Generating summary with AI…" />
                : summary  ? <div className="md-content"><ReactMarkdown>{summary}</ReactMarkdown></div>
                : <div className="empty-state"><i className="fas fa-align-left" /><p>Click <strong>Generate</strong> to create a summary.</p></div>}
            </div>
          </div>
        )}

        {/* ── Keywords ─────────────────────────────── */}
        {activeTab === 'keywords' && (
          <div className="tab-panel">
            <div className="panel-header">
              <h6><i className="fas fa-tags" /> Keywords &amp; Technical Concepts</h6>
              <div className="panel-actions">
                <button className="btn-primary-sm" onClick={handleKeywords} disabled={kwLoading}>
                  <i className="fas fa-magic" /> {keywords ? 'Regenerate' : 'Extract'}
                </button>
                {keywords && (
                  <button className="btn-info-sm" onClick={handleExportKw}>
                    <i className="fas fa-download" /> Export JSON
                  </button>
                )}
              </div>
            </div>
            <div className="panel-body">
              {kwLoading ? <AiLoader text="Extracting keywords…" />
                : keywords ? (
                  <div className="kw-grid">
                    {[
                      ['⭐ Primary Keywords',     keywords.categorized?.primary_keywords,     'primary'],
                      ['⚙️ Technical Methods',    keywords.categorized?.technical_methods,    'method'],
                      ['📊 Datasets & Metrics',   keywords.categorized?.datasets_and_metrics, 'data'],
                      ['📚 Domain Concepts',      keywords.categorized?.domain_concepts,      'domain'],
                    ].map(([label, kws, v]) => (
                      <div key={label} className="kw-section">
                        <div className="kw-section-title">{label}</div>
                        <KeywordCloud keywords={kws || []} variant={v} />
                      </div>
                    ))}
                    <div className="kw-section kw-section-full">
                      <div className="kw-section-title">📋 All Keywords ({keywords.total_count})</div>
                      <KeywordCloud keywords={keywords.all_keywords || []} variant="all" />
                    </div>
                  </div>
                ) : <div className="empty-state"><i className="fas fa-tags" /><p>Click <strong>Extract</strong> to identify keywords.</p></div>}
            </div>
          </div>
        )}

        {/* ── Q&A ──────────────────────────────────── */}
        {activeTab === 'qa' && (
          <div className="qa-layout">
            <div className="chat-panel">
              <div className="panel-header">
                <h6><i className="fas fa-comments" /> Intelligent Q&amp;A (RAG)</h6>
                <button className="btn-danger-sm" onClick={handleClearChat}><i className="fas fa-trash" /> Clear</button>
              </div>
              <div className="chat-messages" ref={chatRef}>
                {messages.length === 0 && (
                  <div className="chat-welcome">
                    <i className="fas fa-robot" />
                    <p>Ask me anything about the research paper.</p>
                    <div className="suggested-questions">
                      {SUGGESTED.map(q => (
                        <button key={q} className="suggested-q" onClick={() => { setQuestion(q); }}>
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {messages.map((m, i) => (
                  <div key={i} className={`chat-bubble ${m.role}`}>
                    <div className="bubble-content">
                      {m.role === 'assistant' && <i className="fas fa-robot" />} {m.text}
                    </div>
                    {m.role === 'assistant' && m.sources > 0 && (
                      <div className="bubble-meta"><i className="fas fa-search" /> {m.sources} source{m.sources !== 1 ? 's' : ''} retrieved</div>
                    )}
                  </div>
                ))}
                {qaLoading && (
                  <div className="chat-bubble assistant">
                    <div className="bubble-content typing-indicator">
                      <span /><span /><span />
                    </div>
                  </div>
                )}
              </div>
              <div className="chat-input-bar">
                <input
                  className="chat-input"
                  placeholder="Ask a question about the paper…"
                  value={question}
                  onChange={e => setQuestion(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleAsk()}
                  disabled={qaLoading}
                />
                <button className="btn-primary-sm" onClick={handleAsk} disabled={qaLoading || !question.trim()}>
                  <i className="fas fa-paper-plane" />
                </button>
              </div>
            </div>
            <div className="context-panel">
              <div className="panel-header"><h6><i className="fas fa-search" /> Retrieved Context</h6></div>
              <div className="panel-body">
                {context.length === 0
                  ? <div className="empty-state small"><i className="fas fa-search" /><p>Retrieved chunks appear here after you ask a question.</p></div>
                  : context.map(c => (
                    <div key={c.chunk_index} className="context-chunk">
                      <div className="chunk-header"><i className="fas fa-file-alt" /> Chunk {c.chunk_index} · Page {c.page}</div>
                      <p>{c.content.substring(0, 400)}{c.content.length > 400 ? '…' : ''}</p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Insights ─────────────────────────────── */}
        {activeTab === 'insights' && (
          <div className="tab-panel">
            <div className="panel-header">
              <h6><i className="fas fa-lightbulb" /> Insights &amp; Novelty</h6>
              <button className="btn-primary-sm" onClick={handleInsights} disabled={insLoading}>
                <i className="fas fa-magic" /> {insights ? 'Regenerate' : 'Extract'}
              </button>
            </div>
            <div className="panel-body">
              {insLoading ? <AiLoader text="Extracting insights…" />
                : insights ? (
                  <div className="insights-layout">
                    <div>
                      <h6 className="insights-label"><i className="fas fa-lightbulb" /> Key Insights</h6>
                      <div className="md-content"><ReactMarkdown>{insights.insights}</ReactMarkdown></div>
                    </div>
                    <div>
                      <h6 className="insights-label"><i className="fas fa-star" /> Novelty Assessment</h6>
                      <div className="md-content"><ReactMarkdown>{insights.novelty}</ReactMarkdown></div>
                    </div>
                  </div>
                ) : <div className="empty-state"><i className="fas fa-lightbulb" /><p>Click <strong>Extract</strong> to generate insights.</p></div>}
            </div>
          </div>
        )}

        {/* ── Info ─────────────────────────────────── */}
        {activeTab === 'info' && (
          <div className="tab-panel">
            <div className="panel-header"><h6><i className="fas fa-info-circle" /> Document Information</h6></div>
            <div className="panel-body">
              <div className="info-grid">
                <div>
                  <h6 className="info-section-title">File Details</h6>
                  <table className="info-table">
                    <tbody>
                      {[['Filename', sessionData?.filename],['File Size', meta.file_size_mb ? `${meta.file_size_mb} MB` : '—'],
                        ['Total Pages', meta.total_pages],['Word Count', meta.word_count?.toLocaleString()],
                        ['Character Count', meta.char_count?.toLocaleString()]].map(([k,v]) => (
                        <tr key={k}><td className="info-key">{k}</td><td>{v ?? '—'}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div>
                  <h6 className="info-section-title">Processing Stats</h6>
                  <table className="info-table">
                    <tbody>
                      {[['Total Chunks', meta.total_chunks],['Avg Chunk Size', meta.avg_chunk_size ? `${meta.avg_chunk_size} chars` : '—'],
                        ['Min Chunk', meta.min_chunk_size ? `${meta.min_chunk_size} chars` : '—'],
                        ['Max Chunk', meta.max_chunk_size ? `${meta.max_chunk_size} chars` : '—'],
                        ['Session Created', sessionData?.created_at ? new Date(sessionData.created_at).toLocaleString() : '—']].map(([k,v]) => (
                        <tr key={k}><td className="info-key">{k}</td><td>{v ?? '—'}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
