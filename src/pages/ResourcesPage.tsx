import { Checklist } from '../components/Checklist'
import { RESOURCE_GROUPS, RESOURCES } from '../data/resources'

export function ResourcesPage() {
  return (
    <div className="wrap page-block reading-panel">
      <p className="kicker">Recursos</p>
      <h1>Recursos y enlaces oficiales</h1>
      <p className="hero-lead">
        Aquí tienes una lista práctica para después del diagnóstico y un
        directorio de enlaces oficiales de España y Canarias. Comprueba siempre
        la sede oficial antes de presentar un trámite.
      </p>

      <Checklist />

      <section className="section-block" aria-labelledby="directorio-titulo">
        <h2 id="directorio-titulo">Directorio oficial</h2>
        <p className="section-lead">
          Enlaces verificados. Si un trámite cambia, manda lo que diga la sede
          oficial.
        </p>
        {RESOURCE_GROUPS.map((group) => (
          <div key={group} className="resource-group">
            <h3>{group}</h3>
            <ul className="resource-list">
              {RESOURCES.filter((resource) => resource.group === group).map(
                (resource) => (
                  <li key={resource.name} className="resource-card">
                    {resource.href ? (
                      <a href={resource.href} rel="noreferrer" target="_blank">
                        {resource.name}
                      </a>
                    ) : (
                      <strong>{resource.name}</strong>
                    )}
                    <p>{resource.detail}</p>
                  </li>
                ),
              )}
            </ul>
          </div>
        ))}
      </section>
    </div>
  )
}
