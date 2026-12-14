import { useEffect, useState } from 'react'
import Home from './components/Home.jsx'
import Search from './components/Search.jsx'
import Watchlist from './components/Watchlist.jsx'
import Detail from './components/Detail.jsx'
import Player from './components/Player.jsx'
import BottomNav from './components/BottomNav.jsx'
import { animeList } from './data/anime.js'

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [tab, setTab] = useState('home')
  const [detailId, setDetailId] = useState(null)
  const [playing, setPlaying] = useState(null) // { animeId, episodeId }
  const [watchlist, setWatchlist] = useState(() => load('animix:watchlist', []))
  const [progress, setProgress] = useState(() => load('animix:progress', {}))

  useEffect(() => {
    localStorage.setItem('animix:watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  useEffect(() => {
    localStorage.setItem('animix:progress', JSON.stringify(progress))
  }, [progress])

  const toggleWatchlist = (id) =>
    setWatchlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [id, ...w]))

  const saveProgress = (animeId, episodeId, time, duration) =>
    setProgress((p) => ({ ...p, [animeId]: { episodeId, time, duration, updatedAt: Date.now() } }))

  const finishEpisode = (animeId) =>
    setProgress((p) => {
      const next = { ...p }
      delete next[animeId]
      return next
    })

  const detail = detailId ? animeList.find((a) => a.id === detailId) : null

  if (playing) {
    const anime = animeList.find((a) => a.id === playing.animeId)
    const idx = anime?.episodes.findIndex((e) => e.id === playing.episodeId) ?? -1
    const episode = anime?.episodes[idx]
    const next = idx >= 0 ? anime.episodes[idx + 1] : null
    const saved = progress[anime.id]

    if (anime && episode) {
      return (
        <Player
          anime={anime}
          episode={episode}
          startTime={saved?.episodeId === episode.id ? saved.time : 0}
          onProgress={saveProgress}
          onFinished={finishEpisode}
          onClose={() => setPlaying(null)}
          onNext={next ? () => setPlaying({ animeId: anime.id, episodeId: next.id }) : null}
        />
      )
    }
  }

  if (detail) {
    return (
      <Detail
        anime={detail}
        progress={progress[detail.id]}
        inWatchlist={watchlist.includes(detail.id)}
        onToggleWatchlist={() => toggleWatchlist(detail.id)}
        onPlay={(episodeId) => setPlaying({ animeId: detail.id, episodeId })}
        onBack={() => setDetailId(null)}
      />
    )
  }

  return (
    <div className="app">
      <main className="main">
        {tab === 'home' && <Home onOpen={setDetailId} progress={progress} />}
        {tab === 'search' && <Search onOpen={setDetailId} />}
        {tab === 'watchlist' && <Watchlist ids={watchlist} onOpen={setDetailId} />}
      </main>
      <BottomNav tab={tab} onChange={setTab} />
    </div>
  )
}
