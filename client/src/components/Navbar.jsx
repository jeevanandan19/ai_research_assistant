import { Link, useNavigate } from 'react-router-dom'

export default function Navbar({ docName = '', showDashboard = false }) {
  return (
    <nav className="glass-nav">
      <div className="nav-inner">
        <Link to="/" className="nav-brand">
          <i className="fas fa-brain" /> ResearchAI
        </Link>
        <div className="nav-links">
          {showDashboard && docName && (
            <span className="nav-doc-name">
              <i className="fas fa-file-pdf" /> {docName}
            </span>
          )}
          <div className="nav-actions">
            <Link to="/upload" className="btn-outline-sm">
              <i className="fas fa-upload" /> New Paper
            </Link>
            <Link to="/" className="btn-outline-sm">
              <i className="fas fa-home" /> Home
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
