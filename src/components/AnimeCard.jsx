export default function AnimeCard({ anime, onOpen, subtitle }) {
  return (
    <button className="card" onClick={() => onOpen(anime.id)}>
      <div
        className="card-art"
        style={{ background: `linear-gradient(135deg, ${anime.colors[0]}, ${anime.colors[1]})` }}
      >
        <span className="card-glyph">{anime.title[0]}</span>
        {anime.rating ? <span className="card-rating">★ {anime.rating}</span> : null}
      </div>
      <div className="card-title">{anime.title}</div>
      <div className="card-sub">{subtitle ?? `${anime.year} · ${anime.genres[0]} · ${anime.episodes.length} eps`}</div>
    </button>
  )
}
