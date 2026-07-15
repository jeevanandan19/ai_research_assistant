export default function AiLoader({ text = 'Processing with AI...' }) {
  return (
    <div className="ai-loader-wrapper">
      <div className="ai-loader">
        <div className="ai-dot" /><div className="ai-dot" /><div className="ai-dot" />
      </div>
      {text && <p className="ai-loader-text">{text}</p>}
    </div>
  )
}
