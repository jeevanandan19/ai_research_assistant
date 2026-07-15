export default function KeywordCloud({ keywords = [], variant = 'all' }) {
  if (!keywords.length) return <span className="text-muted-sm">None detected</span>
  return (
    <div className="keyword-cloud">
      {keywords.map((kw, i) => (
        <span key={i} className={`kw-tag kw-${variant}`}>{kw}</span>
      ))}
    </div>
  )
}
