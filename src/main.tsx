import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { PreferenciasProvider } from './PreferenciasProvider'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PreferenciasProvider>
      <App />
    </PreferenciasProvider>
  </StrictMode>,
)
