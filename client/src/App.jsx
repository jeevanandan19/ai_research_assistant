import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage    from './pages/HomePage'
import UploadPage  from './pages/UploadPage'
import Dashboard   from './pages/Dashboard'

export default function App() {
  return (
    <Routes>
      <Route path="/"          element={<HomePage />} />
      <Route path="/upload"    element={<UploadPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*"          element={<Navigate to="/" replace />} />
    </Routes>
  )
}
