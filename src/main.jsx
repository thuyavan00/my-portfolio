import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// The blog admin (Sveltia CMS) is a separate static page in public/admin.
// If the SPA gets loaded at /admin (dev server fallback, or a host rewrite),
// hand off to it instead of rendering the portfolio.
if (/^\/admin\/?$/.test(window.location.pathname)) {
  window.location.replace('/admin/index.html')
} else {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
