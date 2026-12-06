import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// StrictMode geliştirmede bazı hataları erken yakalamak için bileşenleri iki kez çalıştırır.
// Bu yüzden useEffect'in iki kez çalışması normaldir (CLAUDE.md §11).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
