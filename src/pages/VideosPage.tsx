import { useState } from 'react'
import { VIDEO_FILTERS, VIDEOS, type VideoCategory } from '../data/videos'

export function VideosPage() {
  const [filter, setFilter] = useState<'todos' | VideoCategory>('todos')
  const [playingId, setPlayingId] = useState<string | null>(null)
  const results =
    filter === 'todos'
      ? VIDEOS
      : VIDEOS.filter((video) => video.category === filter)

  return (
    <div className="wrap page-block reading-panel">
      <p className="kicker">Videoteca</p>
      <h1>Vídeos útiles</h1>
      <p className="hero-lead">
        Diez vídeos reales, comprobados en YouTube. Puedes verlos aquí o
        abrirlos en la app si te resulta más cómodo.
      </p>
      <p>
        Elige un tema. El reproductor se abre solo cuando pulsas «Ver vídeo
        aquí», para que la página cargue con calma.
      </p>

      <div className="filter-row" role="group" aria-label="Filtrar vídeos por tema">
        {VIDEO_FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? 'pill is-active' : 'pill'}
            aria-pressed={filter === item.id}
            onClick={() => {
              setFilter(item.id)
              setPlayingId(null)
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="video-grid">
        {results.map((video) => {
          const playing = playingId === video.videoId
          return (
            <article key={video.videoId} className="video-card">
              {playing ? (
                <div className="video-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0`}
                    title={video.title}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  className="video-thumb"
                  onClick={() => setPlayingId(video.videoId)}
                  aria-label={`Ver vídeo aquí: ${video.title}`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                    alt=""
                    width={480}
                    height={360}
                    loading="lazy"
                  />
                  <span>Ver vídeo aquí</span>
                </button>
              )}
              <div className="video-copy">
                <p className="kicker">{video.categoryLabel}</p>
                <h2>{video.title}</h2>
                <p className="video-channel">{video.channel}</p>
                <p>{video.why}</p>
                <div className="button-row">
                  {!playing ? (
                    <button
                      type="button"
                      className="button"
                      onClick={() => setPlayingId(video.videoId)}
                    >
                      Ver vídeo aquí
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="button button-quiet"
                      onClick={() => setPlayingId(null)}
                    >
                      Cerrar el vídeo
                    </button>
                  )}
                  <a
                    className="button button-quiet"
                    href={video.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Abrir en YouTube
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
