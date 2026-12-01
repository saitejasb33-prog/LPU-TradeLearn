import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeLanguageProvider } from './context/ThemeLanguageContext'
import { BugReportProvider } from './context/BugReportContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeLanguageProvider>
      <BugReportProvider>
        <App />
      </BugReportProvider>
    </ThemeLanguageProvider>
  </StrictMode>,
)


