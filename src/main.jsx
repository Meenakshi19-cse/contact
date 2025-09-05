import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ContactApp from './contact-app.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContactApp />
  </StrictMode>,
)
