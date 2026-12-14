import AnimeCard from './AnimeCard.jsx'
import { animeList, getAnime } from '../data/anime.js'

export default function Home({ onOpen, progress }) {
  const featured = animeList[0]

  const continuing = Object.entries(progress)
    .sort((a, b) => b[1].updatedAt - a[1].updatedAt)
    .map(([id, p]) => ({ anime: getAnime(id), ...p }))
    .filter((x) => x.anime)
    .slice(0, 4)

  return (
    <div className="page">
      <header className="topbar">
        <h1 className="logo">animix</h1>
        <span className="logo-tag">anime, anywhere</span>
      </header>

      <button className="hero" onClick={() => onOpen(featured.id)}>
        <div
          className="hero-art"
          style={{ background: `linear-gradient(135deg, ${featured.colors[0]}, ${featured.colors[1]})` }}
        >
          <span className="hero-glyph">{featured.title[0]}</span>
        </div>
        <div className="hero-body">
          <span className="hero-badge">Featured</span>
          <div className="hero-title">{featured.title}</div>
          <div className="hero-meta">
            {featured.year} · {featured.genres.join(' · ')}
          </div>
          <div className="hero-cta">
            <span className="play-pill">▶ Watch now</span>
            <span className="hero-rating">★ {featured.rating}</span>
          </div>
        </div>
      </button>

      {continuing.length > 0 && (
        <section>
          <h2>Continue watching</h2>
          <div className="row">
            {continuing.map(({ anime, time, duration, episodeId }) => {
              const ep = anime.episodes.find((e) => e.id === episodeId)
              const pct = duration ? Math.min(100, (time / duration) * 100) : 0
              return (
                <button key={anime.id} className="continue-card" onClick={() => onOpen(anime.id)}>
                  <div
                    className="continue-art"
                    style={{ background: `linear-gradient(135deg, ${anime.colors[0]}, ${anime.colors[1]})` }}
                  >
                    <span>{anime.title[0]}</span>
                  </div>
                  <div className="continue-title">{anime.title}</div>
                  <div className="continue-sub">Ep {ep?.number ?? '?'} · {pct > 0 ? `${Math.round(pct)}%` : 'resume'}</div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}

      <section>
        <h2>Trending now</h2>
        <div className="grid">
          {animeList.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} onOpen={onOpen} />
          ))}
        </div>
      </section>
    </div>
  )
}
