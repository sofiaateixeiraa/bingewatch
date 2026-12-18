import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import App from './App.tsx'
import ShowsPage from './pages/ShowsPage.tsx'
import DetailPage from './pages/DetailPage.tsx'
import type { Show } from './types/show.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        < Route path="/" element={<ShowsPage watchlist={[]} onToggle={function (_show: Show): void {
          throw new Error('Function not implemented.')
        } } />} />
        < Route path="/shows/:id" element={<DetailPage watchlist={[]} onToggle={function (_show: Show): void {
        } } />} />
        < Route path="/watchlist" element={<App />} />
      </Routes>
    </BrowserRouter>                                         
  </StrictMode>,
)
