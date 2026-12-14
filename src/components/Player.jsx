import { useEffect, useRef, useState } from 'react'

export default function Player({ anime, episode, startTime, onProgress, onFinished, onClose, onNext }) {
  const videoRef = useRef(null)
  const [error, setError] = useState(false)

  // Attach the source: native HLS on Safari/iOS, hls.js (lazy-loaded) everywhere else.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let hls
    let cancelled = false
    setError(false)

    if (episode.src.endsWith('.m3u8')) {
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = episode.src
      } else {
        import('hls.js')
          .then(({ default: Hls }) => {
            if (cancelled) return
            if (!Hls.isSupported()) {
              setError(true)
              return
            }
            hls = new Hls()
            hls.loadSource(episode.src)
            hls.attachMedia(video)
          })
          .catch(() => !cancelled && setError(true))
      }
    } else {
      video.src = episode.src
    }

    return () => {
      cancelled = true
      hls?.destroy()
    }
  }, [episode.src])

  // Resume where the viewer left off.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onLoaded = () => {
      if (startTime > 0 && startTime < video.duration - 5) video.currentTime = startTime
    }
    video.addEventListener('loadedmetadata', onLoaded)
    return () => video.removeEventListener('loadedmetadata', onLoaded)
  }, [startTime])

  // Persist progress while playing, and handle the end of an episode.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const timer = setInterval(() => {
      if (!video.paused && video.currentTime > 0) {
        onProgress(anime.id, episode.id, video.currentTime, video.duration || 0)
      }
    }, 3000)

    const onEnded = () => {
      onFinished(anime.id)
      onNext?.()
    }
    video.addEventListener('ended', onEnded)

    return () => {
      clearInterval(timer)
      video.removeEventListener('ended', onEnded)
    }
  }, [anime.id, episode.id, onNext, onFinished, onProgress])

  return (
    <div className="player-page">
      <div className="player-head">
        <button className="back-btn" onClick={onClose}>
          ←
        </button>
        <div className="player-heading">
          <div className="player-title">{anime.title}</div>
          <div className="player-sub">
            Episode {episode.number} · {episode.title}
          </div>
        </div>
      </div>

      <div className="video-wrap">
        <video ref={videoRef} controls playsInline autoPlay />
      </div>

      {error && <p className="empty">This stream can't be played in your browser.</p>}

      {onNext && (
        <button className="next-btn" onClick={onNext}>
          Next episode →
        </button>
      )}
    </div>
  )
}
