import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        < Route path="/shows/:id" element={<App />} />
        < Route path="/watchlist" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
