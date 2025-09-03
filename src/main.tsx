import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Portfolio from './Portfolio'
import { ThemeProvider } from './context/theme-context'
import { ColorProvider } from './context/color-context'
import './i18n'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <ColorProvider>
        <Portfolio />
      </ColorProvider>
    </ThemeProvider>  
  </StrictMode>,
)
