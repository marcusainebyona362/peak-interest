import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Popcorn, Film, Tv, Star, TrendingUp, Info, LogOut, User } from 'lucide-react'
import MovieCard from './components/MovieCard'
import DetailsModal from './components/DetailsModal'
import AuthModal from './components/AuthModal'
import { useAuth } from './context/AuthContext'
import { getTrending, searchContent, getAnime, getBackdropUrl } from './api/index'
import './App.css'

function App() {
  const { user, signOut } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [heroMovie, setHeroMovie] = useState(null)
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [showAuth, setShowAuth] = useState(false)

  const categories = [
    { id: 'all', icon: <TrendingUp size={20} />, label: 'Trending' },
    { id: 'movie', icon: <Film size={20} />, label: 'Movies' },
    { id: 'tv', icon: <Tv size={20} />, label: 'Series' },
    { id: 'anime', icon: <Popcorn size={20} />, label: 'Anime' },
  ]

  useEffect(() => {
    fetchData()
  }, [activeTab])

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm) {
        handleSearch()
      } else {
        fetchData()
      }
    }, 500)
    return () => clearTimeout(delayDebounceFn)
  }, [searchTerm])

  const fetchData = async () => {
    setLoading(true)
    let data = []
    if (activeTab === 'all') {
      data = await getTrending('all')
      if (data.length > 0) setHeroMovie(data[0])
    } else if (activeTab === 'movie') {
      data = await getTrending('movie')
      if (data.length > 0) setHeroMovie(data[0])
    } else if (activeTab === 'tv') {
      data = await getTrending('tv')
      if (data.length > 0) setHeroMovie(data[0])
    } else if (activeTab === 'anime') {
      data = await getAnime()
      if (data.length > 0) setHeroMovie(data[0])
    }
    setResults(data)
    setLoading(false)
  }

  const handleSearch = async () => {
    setLoading(true)
    const tmdbData = await searchContent(searchTerm)
    setResults(tmdbData)
    setLoading(false)
  }

  const isAnimeTab = activeTab === 'anime'

  return (
    <div className="app-container">
      <nav className="navbar glass">
        <div className="nav-content">
          <div className="logo cursor-pointer" onClick={() => {setActiveTab('all'); setSearchTerm('')}}>
            <Popcorn className="logo-icon" />
            <span>PEAK<span>Interest</span></span>
          </div>

          <div className="search-bar glass">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search movies, series, anime..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="nav-links">
            {user ? (
              <div className="user-menu">
                <span className="user-email"><User size={16} /> {user.email}</span>
                <button className="login-btn" onClick={signOut}><LogOut size={16} /> Sign Out</button>
              </div>
            ) : (
              <button className="login-btn" onClick={() => setShowAuth(true)}>Sign In</button>
            )}
          </div>
        </div>
      </nav>

      <main>
        {!searchTerm && heroMovie && (
          <section
            className="hero"
            style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), #050505), url(${getBackdropUrl(heroMovie.backdrop_path)})` }}
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="hero-content"
            >
              <span className="badge">Trending Now</span>
              <h1>{heroMovie.title || heroMovie.name}</h1>
              <p>{heroMovie.overview}</p>
              <div className="hero-actions">
                <button className="primary-btn">Watch Now</button>
                <button className="secondary-btn glass" onClick={() => setSelectedMovie(heroMovie)}><Info size={20} /> Details</button>
              </div>
            </motion.div>
          </section>
        )}

        <section className="catalog" style={{ marginTop: searchTerm ? '120px' : '0' }}>
          {!searchTerm && (
            <div className="tabs-container sticky glass">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`tab-btn ${activeTab === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(cat.id)}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                  {activeTab === cat.id && (
                    <motion.div layoutId="activeTab" className="active-indicator" />
                  )}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="movie-grid">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={`skeleton-${i}`} className="skeleton-card glass" />
              ))}
            </div>
          ) : (
            <div className="movie-grid">
              {results.map((item) => (
                <MovieCard key={item.id} item={item} onClick={() => setSelectedMovie(item)} />
              ))}
            </div>
          )}

          {!loading && results.length === 0 && (
            <div className="no-results">
              <p>No results found for "{searchTerm}"</p>
            </div>
          )}
        </section>
      </main>

      <AnimatePresence>
        {selectedMovie && (
          <DetailsModal
            item={selectedMovie}
            onClose={() => setSelectedMovie(null)}
          />
        )}
        {showAuth && (
          <AuthModal
            isOpen={showAuth}
            onClose={() => setShowAuth(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
