import { Link } from 'react-router-dom'
import { ArticleCard } from '../components/ArticleCard'
import { AID_SECTIONS } from '../data/aids'
import { getArticle, getArticlesByCategory } from '../data/articles'

export function AidsPage() {
  const schoolGuide = getArticle('apoyos-colegio-canarias')
  const articles = [
    ...getArticlesByCategory('ayudas'),
    ...(schoolGuide ? [schoolGuide] : []),
  ]

  return (
    <div className="wrap page-block reading-panel">
      <p className="kicker">Ayudas y trámites</p>
      <h1>Ayudas y trámites para las familias</h1>
      <p className="hero-lead">
        Aquí siguen las guías ya publicadas y, debajo, más ayudas verificadas
        para Canarias y toda España. El diagnóstico de autismo no concede por sí
        solo estas ayudas: cada prestación tiene sus propios requisitos.
      </p>
      <p>
        Información vigente a 28 de diciembre de 2026. Algunas normas cambian a
        principios de enero de 2027; esos cambios se indican en cada apartado.
      </p>

      <nav className="jump-nav" aria-label="Ir a un apartado de ayudas">
        <a href="#guias-publicadas">Guías ya publicadas</a>
        {AID_SECTIONS.map((section) => (
          <a key={section.id} href={`#${section.id}`}>
            {section.title}
          </a>
        ))}
      </nav>

      <section id="guias-publicadas" className="aid-block">
        <h2>Guías ya publicadas</h2>
        <p>
          Becas NEAE 2026-2027, grado de discapacidad en Canarias y apoyos
          escolares TEA en Canarias.
        </p>
        <div className="article-grid">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
        <p className="section-note">
          Si acabas de empezar, la{' '}
          <Link to="/recursos#lista">lista de primeros pasos y trámites</Link> te
          ayuda a no perder el hilo.
        </p>
      </section>

      {AID_SECTIONS.map((section) => (
        <section key={section.id} id={section.id} className="aid-block">
          {section.kicker ? <p className="kicker">{section.kicker}</p> : null}
          <h2>{section.title}</h2>
          {section.id === 'cume' && section.highlight ? (
            <p className="aid-highlight">{section.highlight}</p>
          ) : null}
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.table ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((header) => (
                      <th key={header} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) =>
                        index === 0 ? (
                          <th key={cell} scope="row">
                            {cell}
                          </th>
                        ) : (
                          <td key={cell}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {section.bullets ? (
            <ul>
              {section.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {section.steps ? (
            <ol className="aid-steps">
              {section.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ) : null}
          {section.id !== 'cume' && section.highlight ? (
            <p className="aid-highlight">{section.highlight}</p>
          ) : null}
          <div className="sources-box">
            <h3>Fuentes oficiales</h3>
            <ul>
              {section.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  )
}
