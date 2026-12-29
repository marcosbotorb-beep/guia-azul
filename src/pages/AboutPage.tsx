import { Link } from 'react-router-dom'
import { ABOUT, AUTHOR_NAME } from '../data/site'
import { assetUrl } from '../lib/asset'

export function AboutPage() {
  return (
    <div className="wrap page-block about-page reading-panel">
      <p className="kicker">Sobre mí</p>
      <div className="about-hero">
        <img
          className="about-photo"
          src={assetUrl('images/marcos-bio-v2.jpg')}
          alt={`Retrato de ${AUTHOR_NAME}, desde Canarias`}
        />
        <div>
          <h1>{ABOUT.title}</h1>
          {ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <aside className="heart-block" aria-labelledby="corazon-titulo">
        <h2 id="corazon-titulo">{ABOUT.heartLead}</h2>
        <p>{ABOUT.heartBody}</p>
      </aside>

      <p className="about-contact">
        <Link className="button" to="/contacto">
          Escríbeme
        </Link>
      </p>
    </div>
  )
}
