import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LangProvider } from './context/LangContext'
import App from './App'
import './styles/tokens.css'
import './styles/base.css'
import './styles/background.css'
import './styles/components.css'
import './styles/sections.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </StrictMode>,
)
