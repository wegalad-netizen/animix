export default function Detail({ anime, progress, inWatchlist, onToggleWatchlist, onPlay, onBack }) {
  const resumeId = progress?.episodeId

  return (
    <div className="page detail">
      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>

      <div
        className="detail-hero"
        style={{ background: `linear-gradient(135deg, ${anime.colors[0]}, ${anime.colors[1]})` }}
      >
        <span className="detail-glyph">{anime.title[0]}</span>
      </div>

      <div className="detail-head">
        <h1 className="detail-title">{anime.title}</h1>
        <button
          className={`heart ${inWatchlist ? 'heart-on' : ''}`}
          onClick={onToggleWatchlist}
          aria-label="Toggle watchlist"
        >
          {inWatchlist ? '♥' : '♡'}
        </button>
      </div>

      <div className="detail-meta">
        <span className="rating-pill">★ {anime.rating}</span>
        <span>{anime.year}</span>
        <span>{anime.episodes.length} episodes</span>
      </div>

      <div className="chips chips-static">
        {anime.genres.map((g) => (
          <span key={g} className="chip">{g}</span>
        ))}
      </div>

      <p className="synopsis">{anime.synopsis}</p>

      <h2>Episodes</h2>
      <div className="episode-list">
        {anime.episodes.map((ep) => (
          <button key={ep.id} className="episode" onClick={() => onPlay(ep.id)}>
            <span className={`ep-play ${resumeId === ep.id ? 'ep-play-resume' : ''}`}>
              {resumeId === ep.id ? '▶' : ep.number}
            </span>
            <span className="ep-info">
              <span className="ep-title">{ep.title}</span>
              <span className="ep-sub">
                Episode {ep.number}
                {resumeId === ep.id ? ' · continue' : ''}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
