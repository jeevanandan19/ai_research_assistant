import { Link } from 'react-router-dom'

const features = [
  { icon: 'fa-file-pdf',      grad: 'grad-purple',  title: 'PDF Processing',      desc: 'Upload research papers up to 50 MB. Text extracted page-by-page and split into optimal chunks.' },
  { icon: 'fa-align-left',    grad: 'grad-pink',    title: 'Structured Summary',   desc: 'Abstract, Detailed Summary, Key Contributions, Limitations, and Future Work — all AI-generated.' },
  { icon: 'fa-tags',          grad: 'grad-blue',    title: 'Keyword Extraction',   desc: 'Primary Keywords, Technical Methods, Datasets & Metrics, and Domain Concepts extracted automatically.' },
  { icon: 'fa-comments',      grad: 'grad-green',   title: 'Intelligent Q&A',      desc: 'Ask anything about the paper. FAISS retrieves relevant chunks and Gemini generates grounded answers.' },
  { icon: 'fa-lightbulb',     grad: 'grad-orange',  title: 'Key Insights',         desc: 'Core research insight, technical innovation, empirical findings, and broader impact in seconds.' },
  { icon: 'fa-database',      grad: 'grad-lavender',title: 'FAISS Vector Search',  desc: 'All chunks are embedded with all-MiniLM-L6-v2 and stored in FAISS for fast semantic retrieval.' },
]

const steps = [
  { num: 1, title: 'Upload PDF',           desc: 'Drag and drop your research paper.' },
  { num: 2, title: 'Text Extraction',      desc: 'PyPDFLoader extracts text page-by-page.' },
  { num: 3, title: 'Embed & Index',        desc: 'HuggingFace embeds chunks into FAISS.' },
  { num: 4, title: 'RAG & LLM',            desc: 'Semantic search feeds context to Gemini.' },
]

const techs = ['Python', 'Flask', 'LangChain', 'FAISS', 'HuggingFace', 'Gemini', 'ReactJS', 'Node.js']

export default function HomePage() {
  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className="glass-nav">
        <div className="nav-inner">
          <span className="nav-brand"><i className="fas fa-brain" /> ResearchAI</span>
          <div className="nav-actions">
            <a href="#features"    className="nav-link">Features</a>
            <a href="#how-it-works"className="nav-link">How It Works</a>
            <a href="#tech-stack"  className="nav-link">Tech Stack</a>
            <Link to="/upload" className="btn-primary-sm">
              <i className="fas fa-upload" /> Try Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="badge-pill"><i className="fas fa-robot" /> Powered by LangChain + RAG + FAISS</div>
          <h1 className="hero-title">AI Research<br/><span className="text-gradient">Assistant Agent</span></h1>
          <p className="hero-subtitle">
            Upload any research paper and instantly get structured summaries, keyword extraction,
            insightful analysis, and intelligent Q&A — all grounded in your document.
          </p>
          <div className="hero-ctas">
            <Link to="/upload" className="btn-primary-lg"><i className="fas fa-upload" /> Upload Paper</Link>
            <a href="#features"   className="btn-outline-lg">Learn More <i className="fas fa-arrow-down" /></a>
          </div>
          <div className="hero-stats">
            {['RAG','FAISS','LLM','NLP'].map(s => (
              <div key={s} className="stat-pill">
                <div className="stat-pill-val">{s}</div>
                <div className="stat-pill-label">{s === 'RAG' ? 'Retrieval-Augmented' : s === 'FAISS' ? 'Vector Database' : s === 'LLM' ? 'AI Powered' : 'Smart Analysis'}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Powerful Research Features</h2>
          <p className="section-sub">Everything you need to deeply understand research papers</p>
          <div className="grid-3">
            {features.map(f => (
              <div key={f.title} className="feature-card">
                <div className={`feature-icon ${f.grad}`}><i className={`fas ${f.icon}`} /></div>
                <h5>{f.title}</h5>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <p className="section-sub">A complete RAG pipeline from PDF to insights</p>
          <div className="pipeline-steps">
            {steps.map((s, i) => (
              <>
                <div key={s.num} className="pipeline-step">
                  <div className="step-num">{s.num}</div>
                  <h6>{s.title}</h6>
                  <p>{s.desc}</p>
                </div>
                {i < steps.length - 1 && <div className="pipeline-arrow"><i className="fas fa-chevron-right" /></div>}
              </>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="tech-stack" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Technology Stack</h2>
          <div className="tech-badges">
            {techs.map(t => <span key={t} className="tech-badge">{t}</span>)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff', marginBottom: '1rem' }}>Ready to Analyse Your Research?</h2>
          <Link to="/upload" className="btn-light-lg"><i className="fas fa-rocket" /> Get Started</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p><i className="fas fa-brain" /> AI Research Assistant Agent</p>
        <p>Built with LangChain · FAISS · HuggingFace · Flask · ReactJS · Node.js</p>
      </footer>
    </div>
  )
}
