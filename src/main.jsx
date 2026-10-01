import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// Self-hosted variable fonts — the theme names these in index.css, so they
// need to actually be loaded or the browser silently falls back to a
// system font. Cormorant Garamond carries the display/heading voice
// (editorial, a little luxury), Manrope stays for body/UI text where a
// serif would slow reading down, and Noto Sans Arabic covers the
// Arabic-language founder story — Manrope has no Arabic glyphs at all.
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/manrope'
import '@fontsource-variable/noto-sans-arabic'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
