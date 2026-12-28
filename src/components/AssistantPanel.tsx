import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ASSISTANT_DISCLAIMER,
  ASSISTANT_ENTRIES,
} from '../data/assistant'
import { findAssistantAnswers } from '../lib/assistant'

const FEATURED_IDS = [
  'beca',
  'discapacidad',
  '012',
  'eoep',
  'enclave',
  'diagnostico',
  'crisis',
  'tenerife',
]

const PHASE2_IDS = [
  'cursos',
  'consejos',
  'videos',
  'atencion-temprana',
  'dependencia',
  'irpf',
  'inss',
  'cume',
]

export function AssistantPanel() {
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState('')
  const answers = useMemo(() => findAssistantAnswers(submitted), [submitted])
  const featured = ASSISTANT_ENTRIES.filter((entry) =>
    FEATURED_IDS.includes(entry.id),
  )
  const phase2 = ASSISTANT_ENTRIES.filter((entry) =>
    PHASE2_IDS.includes(entry.id),
  )

  function ask(value: string) {
    const next = value.trim()
    setQuery(next)
    setSubmitted(next)
  }

  return (
    <section className="assistant-panel" id="pregunta" aria-labelledby="pregunta-titulo">
      <p className="kicker">Orientación al momento</p>
      <h2 id="pregunta-titulo">¿Tienes una duda ahora? Pregunta a Guía Azul</h2>
      <p>
        Pulsa una duda frecuente o escribe palabras como beca, 012,
        discapacidad, cursos, consejos, vídeos, atención temprana, dependencia,
        IRPF, INSS o CUME. La respuesta sale de las guías verificadas de este
        sitio.
      </p>

      <div className="filter-row" role="group" aria-label="Dudas frecuentes">
        {featured.map((entry) => (
          <button
            key={entry.id}
            type="button"
            className="pill"
            onClick={() => ask(entry.keywords[0] ?? entry.question)}
          >
            {entry.shortLabel}
          </button>
        ))}
      </div>
      <div className="filter-row" role="group" aria-label="Dudas de la nueva guía">
        {phase2.map((entry) => (
          <button
            key={entry.id}
            type="button"
            className="pill"
            onClick={() => ask(entry.keywords[0] ?? entry.question)}
          >
            {entry.shortLabel}
          </button>
        ))}
      </div>

      <form
        className="assistant-form"
        onSubmit={(event) => {
          event.preventDefault()
          ask(query)
        }}
      >
        <label htmlFor="pregunta-guia">Escribe tu duda con tus palabras</label>
        <div className="assistant-form-row">
          <input
            id="pregunta-guia"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Por ejemplo: beca 400 euros o teléfono 012"
            autoComplete="off"
          />
          <button type="submit" className="button">
            Buscar respuesta
          </button>
        </div>
      </form>

      <p className="assistant-note">{ASSISTANT_DISCLAIMER}</p>

      {submitted ? (
        answers.length > 0 ? (
          <div className="assistant-results" aria-live="polite">
            {answers.map((entry) => (
              <article key={entry.id} className="assistant-answer">
                <h3>{entry.question}</h3>
                <p>{entry.answer}</p>
                <p>
                  <Link to={entry.guidePath}>Abrir la guía: {entry.guideLabel}</Link>
                </p>
                <ul>
                  {entry.sources.map((source) => (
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
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state" role="status">
            No encontré una guía con esas palabras. Prueba con beca, 012,
            cursos, consejos, vídeos, atención temprana, dependencia, IRPF, INSS
            o CUME, o abre las secciones de la portada.
          </p>
        )
      ) : null}
    </section>
  )
}
