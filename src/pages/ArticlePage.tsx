import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getArticle } from '../data/articles'
import { CATEGORY_LABEL } from '../data/site'

export function ArticlePage() {
  const { slug } = useParams()
  const article = slug ? getArticle(slug) : undefined

  useEffect(() => {
    const openPodcast = () => {
      document.querySelectorAll('details.podcast-box').forEach((node) => {
        ;(node as HTMLDetailsElement).open = true
      })
    }
    window.addEventListener('beforeprint', openPodcast)
    return () => window.removeEventListener('beforeprint', openPodcast)
  }, [])

  if (!article) {
    return (
      <div className="wrap page-block reading-panel">
        <h1>Esta guía no está disponible</h1>
        <p>Puede que el enlace haya cambiado. Vuelve al inicio para seguir.</p>
        <Link className="button" to="/">
          Volver al inicio
        </Link>
      </div>
    )
  }

  return (
    <article className="article-page wrap reading-panel">
      <p className="print-only print-brand">Guía Azul en Familia</p>
      <p className="badge">{CATEGORY_LABEL[article.category]}</p>
      <h1>{article.title}</h1>
      <p className="meta">
        Publicado en {article.publishedLabel} · {article.readingMinutes} min de
        lectura
      </p>
      <p className="verified">{article.verifiedLabel}</p>

      <div className="button-row no-print">
        <button type="button" className="button" onClick={() => window.print()}>
          Imprimir o guardar en PDF
        </button>
        <Link className="button button-quiet" to="/">
          Volver a las guías
        </Link>
      </div>

      <aside className="summary-box" aria-labelledby="resumen-titulo">
        <h2 id="resumen-titulo">En resumen</h2>
        <ul>
          {article.summary.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </aside>

      <nav className="toc no-print" aria-label="Contenido de la guía">
        <p>En esta guía</p>
        <ol>
          {article.sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      {article.sections.map((section) => (
        <section key={section.id} id={section.id} className="article-section">
          <h2>{section.title}</h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.bullets ? (
            <ul>
              {section.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {section.steps ? (
            <ol className="steps">
              {section.steps.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          ) : null}
          {section.note ? <p className="note">{section.note}</p> : null}
        </section>
      ))}

      <aside className="sources-box" aria-labelledby="fuentes-titulo">
        <h2 id="fuentes-titulo">Fuentes oficiales</h2>
        <ul>
          {article.sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} rel="noreferrer" target="_blank">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <details className="podcast-box">
        <summary>Guion breve para audio / podcast</summary>
        <p>
          Texto pensado para leer en voz alta, de un minuto a minuto y medio.
          Puedes usarlo para grabar un episodio corto.
        </p>
        <p className="podcast-script">{article.podcastScript}</p>
      </details>
    </article>
  )
}
