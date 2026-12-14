import AnimeCard from './AnimeCard.jsx'
import { getAnime } from '../data/anime.js'

export default function Watchlist({ ids, onOpen }) {
  const items = ids.map(getAnime).filter(Boolean)

  return (
    <div className="page">
      <header className="topbar">
        <h1 className="logo">watchlist</h1>
      </header>

      {items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-glyph">♡</div>
          <p className="empty-title">Nothing saved yet</p>
          <p className="empty">Tap the heart on any anime to keep it here.</p>
        </div>
      ) : (
        <div className="grid">
          {items.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} onOpen={onOpen} />
          ))}
        </div>
      )}
    </div>
  )
}
