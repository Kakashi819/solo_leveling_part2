import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'
import ContinuousPdf from './components/ContinuousPdf.jsx'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-[#12121a]/80 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-white">
          <img src="/solo leveling.png" alt="Solo Leveling Logo" className="w-8 h-8 object-contain" />
          <span><span className="text-primary">Solo</span>Leveling</span>
        </Link>
        <nav className="hidden md:flex gap-5 text-sm text-gray-300">
          <Link to="/" className="hover:text-white transition">Home</Link>
          <Link to="/chapters" className="hover:text-white transition">All Chapters</Link>
          <a href="/api/docs" target="_blank" className="hover:text-white transition">API</a>
        </nav>
        <div className="ml-auto flex-1 max-w-md">
          <input placeholder="Search chapters…" className="w-full rounded-md bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
      </div>
    </header>
  )
}

function Home() {
  const [chapters, setChapters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/chapters`)
        const data = await res.json()
        setChapters(data.items || [])
      } catch (e) {
        setError('Failed to load chapters')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  // Update page title and meta for SEO
  useEffect(() => {
    document.title = 'Solo Leveling - Read All 180 Chapters Online Free | Manhwa Reader'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.content = 'Read Solo Leveling manhwa online for free. Access all 180 chapters with our smooth, responsive reader. Experience Sung Jin-Woo\'s journey from E-rank to S-rank hunter.'
    }
  }, [])

  return (
    <div>
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl md:text-4xl font-extrabold">Solo Leveling - Complete Manhwa Collection</h1>
          <p className="text-gray-400 mt-2 text-lg">Read the complete Solo Leveling manhwa series online. Follow Sung Jin-Woo's incredible transformation from the world's weakest E-rank hunter to humanity's strongest S-rank hunter. Experience all 180 chapters with our smooth, responsive reader optimized for mobile and desktop.</p>
          <div className="mt-6 space-y-3">
            <button onClick={() => navigate('/read/0')} className="block sm:inline-block mt-4 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-semibold transition">Start Reading Chapter 1</button>
            <p className="text-sm text-gray-300">★ Updated daily • Free to read • Mobile optimized • No ads interruption</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-3">All Solo Leveling Chapters (1-180)</h2>
          <p className="text-gray-300">Browse and read any chapter from the complete Solo Leveling series. Each chapter is available in high-quality PDF format with continuous scroll reading experience.</p>
        </div>
        {loading && <div className="text-gray-400 text-center py-8">Loading chapters...</div>}
        {error && <div className="text-red-400 text-center py-8">{error}</div>}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {chapters.map(c => (
            <article key={c.id} className="group">
              <button onClick={() => navigate(`/read/${c.id}`)} className="w-full group relative overflow-hidden rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition p-3 text-left">
                <div className="aspect-[3/4] w-full rounded-md bg-gradient-to-br from-accent/20 to-primary/20 group-hover:from-accent/30 group-hover:to-primary/30 mb-3" />
                <h3 className="text-sm font-semibold">{c.title}</h3>
                <p className="text-xs text-gray-400">Chapter {c.id} • PDF</p>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="bg-white/5 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">About Solo Leveling</h2>
          <p className="text-gray-300 leading-relaxed">
            Solo Leveling (나 혼자만 레벨업) is a South Korean web novel written by Chugong. The story follows Sung Jin-Woo, initially the world's weakest E-rank hunter, who gains the unique ability to level up infinitely. Set in a world where portals to dungeons filled with monsters have appeared, hunters with special abilities fight these creatures to protect humanity. Experience this epic journey through our comprehensive online reader featuring all 180 chapters in high quality.
          </p>
        </div>
      </section>
    </div>
  )
}

function Reader() {
  const { id } = useParams()
  const chId = Math.max(0, Math.min(179, Number(id) || 0))
  const navigate = useNavigate()
  const pdfUrl = `/api/chapters/${chId}/pdf`

  const goto = (n) => navigate(`/read/${n}`)

  // Update page title and meta for each chapter
  useEffect(() => {
    document.title = `Solo Leveling Chapter ${chId} - Read Online Free | Manhwa Reader`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.content = `Read Solo Leveling Chapter ${chId} online for free. Continue Sung Jin-Woo's epic journey in this Korean manhwa. High-quality PDF reader with smooth scrolling.`
    }
    
    // Update canonical URL
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.href = `https://yoursite.com/read/${chId}`
    }
  }, [chId])

  return (
    <div className="h-[calc(100vh-56px)] flex flex-col">
      <div className="px-3 py-2 border-b border-white/10 bg-[#101018] flex items-center gap-2">
        <button onClick={() => goto(Math.max(0, chId - 1))} disabled={chId <= 0} className="px-3 py-1 rounded bg-white/10 disabled:opacity-40 text-sm hover:bg-white/20 transition">Prev</button>
        <div className="text-sm">Chapter</div>
        <input type="number" aria-label="Chapter number" min={0} max={179} value={chId} onChange={(e) => goto(Math.max(0, Math.min(179, Number(e.target.value))))} className="w-20 bg-white/5 border border-white/10 rounded px-2 py-1 text-sm" />
        <button onClick={() => goto(Math.min(179, chId + 1))} disabled={chId >= 179} className="px-3 py-1 rounded bg-white/10 disabled:opacity-40 text-sm hover:bg-white/20 transition">Next</button>
        <div className="ml-auto text-xs text-gray-400">Chapter {chId} of 180</div>
      </div>
      <div className="flex-1 overflow-auto">
        <ContinuousPdf src={pdfUrl} className="max-w-4xl mx-auto p-2 sm:p-4" />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/read/:id" element={<Reader />} />
      </Routes>
    </BrowserRouter>
  )
}
