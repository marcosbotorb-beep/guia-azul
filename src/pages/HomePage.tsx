import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArticleCard } from '../components/ArticleCard'
import { AssistantPanel } from '../components/AssistantPanel'
import { Disclaimer } from '../components/Disclaimer'
import { AUTHOR_NAME, BRAND_SEAL, LEARN_NAV, SECTIONS, SITE_NAME } from '../data/site'
import { filterArticles, type ArticleFilter } from '../lib/search'

const FILTERS: { id: ArticleFilter; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'dia-a-dia', label: 'Día a día' },
  { id: 'colegio', label: 'Colegio' },
  { id: 'ayudas', label: 'Ayudas' },
]

export function HomePage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ArticleFilter>('todas')
  const results = useMemo(
    () => filterArticles(query, category),
    [query, category],
  )

  return (
    <>
      <section className="hero-visual">
        <div className="hero-visual-media" aria-hidden="true" />
        <div className="wrap hero-visual-copy">
          <p className="kicker">{BRAND_SEAL}</p>
          <h1>{SITE_NAME}</h1>
          <p className="hero-lead">
            Un rincón calmado para madres, padres, tíos, tías, abuelos, abuelas y
            cuidadores que acompañan a un niño o una niña en el espectro del
            autismo. Aquí encontrarás pasos claros, sin prisa y sin ruido.
          </p>
          <p>
            Me llamo {AUTHOR_NAME}. Vivo en Canarias y soy tío de un niño autista
            de cuatro años. Esta guía nace para que una familia no tenga que dar
            tumbos sola entre papeles, plazos y noches sin dormir.
          </p>
          <div className="button-row">
            <Link className="button" to="/pregunta">
              Pregunta a Guía Azul
            </Link>
            <Link className="button button-quiet" to="/sobre-mi">
              Conocer a Marcos
            </Link>
            <Link className="button button-quiet" to="/consejos">
              Ver consejos del día a día
            </Link>
            <Link className="button button-quiet" to="/recursos#lista">
              Abrir la lista de primeros pasos
            </Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <Disclaimer />
      </div>

      <section className="wrap section-block" aria-labelledby="secciones-titulo">
        <h2 id="secciones-titulo">Por dónde empezar</h2>
        <p className="section-lead">
          Elige el tema que más te urge hoy. Puedes volver cuando lo necesites.
        </p>
        <div className="section-grid">
          {SECTIONS.map((section) => (
            <Link key={section.id} className="section-card" to={section.path}>
              <h3>{section.title}</h3>
              <p>{section.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section-block" aria-labelledby="aprender-titulo">
        <h2 id="aprender-titulo">Aprender, ver y orientarte</h2>
        <p className="section-lead">
          Cursos gratuitos, consejos para el día a día y vídeos útiles, con
          enlaces oficiales y sin ruido.
        </p>
        <div className="section-grid learn-grid">
          {LEARN_NAV.map((item) => (
            <Link key={item.path} className="section-card" to={item.path}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Link>
          ))}
          <Link className="section-card" to="/ayudas#cume">
            <h3>Más ayudas para las familias</h3>
            <p>
              Atención temprana, dependencia, IRPF, INSS, permisos laborales y la
              novedad CUME de 2027.
            </p>
          </Link>
        </div>
      </section>

      <section className="wrap section-block">
        <AssistantPanel />
      </section>

      <section className="wrap section-block" id="guias" aria-labelledby="guias-titulo">
        <h2 id="guias-titulo">Guías para leer con calma</h2>
        <p className="section-lead">
          Busca una palabra o filtra por tema. Cada guía se puede imprimir y
          llevar a una reunión.
        </p>

        <div className="search-panel">
          <label htmlFor="buscar-guias">Buscar en las guías</label>
          <input
            id="buscar-guias"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Por ejemplo: beca, EOEP, rutinas o 012"
            autoComplete="off"
          />
          <div className="filter-row" role="group" aria-label="Filtrar por tema">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={category === filter.id ? 'pill is-active' : 'pill'}
                aria-pressed={category === filter.id}
                onClick={() => setCategory(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {results.length > 0 ? (
          <div className="article-grid">
            {results.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <p className="empty-state" role="status">
            No hay guías con esas palabras. Prueba con otra búsqueda o quita el
            filtro.
          </p>
        )}
      </section>
    </>
  )
}
