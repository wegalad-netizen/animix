import { useMemo, useState } from 'react'
import AnimeCard from './AnimeCard.jsx'
import { animeList } from '../data/anime.js'

const allGenres = [...new Set(animeList.flatMap((a) => a.genres))].sort()

export default function Search({ onOpen }) {
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState(null)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return animeList.filter((a) => {
      const matchesQuery =
        !q || a.title.toLowerCase().includes(q) || a.genres.some((g) => g.toLowerCase().includes(q))
      const matchesGenre = !genre || a.genres.includes(genre)
      return matchesQuery && matchesGenre
    })
  }, [query, genre])

  return (
    <div className="page">
      <header className="topbar">
        <h1 className="logo">search</h1>
      </header>

      <input
        className="search-input"
        placeholder="Search anime, genres…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />

      <div className="chips">
        {allGenres.map((g) => (
          <button
            key={g}
            className={`chip ${genre === g ? 'chip-active' : ''}`}
            onClick={() => setGenre(genre === g ? null : g)}
          >
            {g}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <p className="empty">No results. Try another title or genre.</p>
      ) : (
        <div className="grid">
          {results.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} onOpen={onOpen} />
          ))}
        </div>
      )}
    </div>
  )
}
