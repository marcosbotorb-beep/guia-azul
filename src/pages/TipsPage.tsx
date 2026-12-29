import { useState } from 'react'
import { TIP_CATEGORIES, type TipCategoryId } from '../data/tips'

export function TipsPage() {
  const [active, setActive] = useState<TipCategoryId>('rutinas')
  const category =
    TIP_CATEGORIES.find((item) => item.id === active) ?? TIP_CATEGORIES[0]

  return (
    <div className="wrap page-block reading-panel">
      <p className="kicker">Día a día</p>
      <h1>Consejos y tips prácticos</h1>
      <p className="hero-lead">
        Si entras cansado o cansada desde el móvil, empieza por una sola
        categoría. Son ideas concretas para casa, el colegio y las salidas.
      </p>
      <p>
        Cada niño y cada niña es diferente. Adapta estas ideas a lo que mejor le
        funcione y consulta con su equipo de apoyo cuando tengas dudas.
      </p>

      <div
        className="filter-row tip-tabs"
        role="tablist"
        aria-label="Categorías de consejos"
      >
        {TIP_CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={active === item.id}
            aria-controls={`panel-${item.id}`}
            className={active === item.id ? 'pill is-active' : 'pill'}
            onClick={() => setActive(item.id)}
          >
            {item.shortLabel}
          </button>
        ))}
      </div>

      <section
        className="tip-panel"
        role="tabpanel"
        id={`panel-${category.id}`}
        aria-labelledby={`tab-${category.id}`}
      >
        <h2>{category.title}</h2>
        <p className="section-lead">{category.intro}</p>
        <ol className="tip-list">
          {category.tips.map((tip) => (
            <li key={tip.title} className="tip-card">
              <h3>{tip.title}</h3>
              <p>{tip.body}</p>
            </li>
          ))}
        </ol>
        <div className="sources-box">
          <h3>Herramientas y guías gratuitas</h3>
          <ul>
            {category.resources.map((resource) => (
              <li key={resource.href}>
                <a
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {resource.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
