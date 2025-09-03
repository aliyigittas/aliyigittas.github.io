import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import Portfolio from './Portfolio'
import { ThemeProvider } from './context/theme-context'
import { ColorProvider } from './context/color-context'
import './i18n'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <ColorProvider>
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/tr" element={<Portfolio />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ColorProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
