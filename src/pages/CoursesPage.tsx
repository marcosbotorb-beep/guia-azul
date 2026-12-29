import { useMemo, useState } from 'react'
import { COURSES, COURSE_SCOPES, type CourseScope } from '../data/courses'

function normalize(value: string): string {
  return value
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
}

export function CoursesPage() {
  const [scope, setScope] = useState<'todos' | CourseScope>('todos')
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const needle = normalize(query.trim())
    return COURSES.filter((course) => {
      if (scope !== 'todos' && course.scope !== scope) return false
      if (!needle) return true
      const haystack = normalize(
        [
          course.title,
          course.entity,
          course.scopeLabel,
          course.modality,
          course.availability,
          course.audience,
          course.description,
          course.nuance,
        ].join(' '),
      )
      return haystack.includes(needle)
    })
  }, [query, scope])

  return (
    <div className="wrap page-block reading-panel">
      <p className="kicker">Formación gratuita</p>
      <h1>Cursos y recursos sobre TEA</h1>
      <p className="hero-lead">
        Aquí tienes 14 recursos verificados para familias. Algunos son cursos,
        otros son guías, revistas o pódcast. Cada ficha dice con claridad qué es
        y si está siempre abierto o se abre por convocatorias.
      </p>
      <p>
        Cada niño y cada niña es diferente. Adapta estas ideas a lo que mejor le
        funcione y consulta con su equipo de apoyo cuando tengas dudas.
      </p>

      <div className="search-panel">
        <label htmlFor="buscar-cursos">Buscar un curso o un recurso</label>
        <input
          id="buscar-cursos"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="ARASAAC, Canarias o pictogramas"
          autoComplete="off"
        />
        <div className="filter-row" role="group" aria-label="Filtrar por ámbito">
          {COURSE_SCOPES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={scope === item.id ? 'pill is-active' : 'pill'}
              aria-pressed={scope === item.id}
              onClick={() => setScope(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count" role="status">
        {results.length === 1
          ? '1 recurso encontrado'
          : `${results.length} recursos encontrados`}
      </p>

      {results.length > 0 ? (
        <div className="course-grid">
          {results.map((course) => (
            <article key={course.id} className="course-card">
              <div className="badge-row">
                <span className="badge-chip">{course.scopeLabel}</span>
                <span
                  className={
                    course.availability === 'siempre abierto'
                      ? 'badge-chip badge-open'
                      : 'badge-chip badge-call'
                  }
                >
                  {course.availability === 'siempre abierto'
                    ? 'Siempre abierto'
                    : 'Por convocatorias'}
                </span>
              </div>
              <h2>{course.title}</h2>
              <p className="course-entity">{course.entity}</p>
              <dl className="course-meta">
                <div>
                  <dt>Ámbito</dt>
                  <dd>{course.scopeLabel}</dd>
                </div>
                <div>
                  <dt>Modalidad</dt>
                  <dd>{course.modality}</dd>
                </div>
                <div>
                  <dt>Dirigido a</dt>
                  <dd>{course.audience}</dd>
                </div>
              </dl>
              <p>{course.description}</p>
              <p className="note">{course.nuance}</p>
              <div className="button-row">
                {course.links.map((link) => (
                  <a
                    key={link.href}
                    className="button"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state" role="status">
          No hay recursos con esas palabras. Prueba con otra búsqueda o quita el
          filtro.
        </p>
      )}
    </div>
  )
}
