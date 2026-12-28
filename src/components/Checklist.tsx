import { useEffect, useMemo, useState } from 'react'
import { CHECKLIST_ITEMS } from '../data/checklist'
import { readChecklistState, writeChecklistState } from '../lib/storage'

export function Checklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() =>
    readChecklistState(),
  )
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    writeChecklistState(checked)
  }, [checked])

  const doneCount = useMemo(
    () => CHECKLIST_ITEMS.filter((item) => checked[item.id]).length,
    [checked],
  )
  const total = CHECKLIST_ITEMS.length
  const percent = Math.round((doneCount / total) * 100)

  function toggle(id: string) {
    setChecked((current) => ({ ...current, [id]: !current[id] }))
  }

  function reset() {
    setChecked({})
    setConfirmReset(false)
  }

  return (
    <section className="checklist" id="lista" aria-labelledby="lista-titulo">
      <div className="checklist-head">
        <div>
          <p className="kicker">Para llevar el ritmo con calma</p>
          <h2 id="lista-titulo">Primeros pasos y trámites</h2>
          <p>
            Marca cada paso cuando lo hayas hecho. La lista se guarda en este
            navegador, para que puedas seguir otro día.
          </p>
        </div>
        <p className="checklist-count" aria-live="polite">
          {doneCount} de {total} pasos
        </p>
      </div>

      <div
        className="progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label="Progreso de la lista de primeros pasos"
      >
        <span style={{ width: `${percent}%` }} />
      </div>

      <ul className="checklist-items">
        {CHECKLIST_ITEMS.map((item) => {
          const isChecked = Boolean(checked[item.id])
          return (
            <li key={item.id}>
              <label className={isChecked ? 'check-item is-done' : 'check-item'}>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(item.id)}
                />
                <span>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </span>
              </label>
            </li>
          )
        })}
      </ul>

      {confirmReset ? (
        <div className="reset-confirm" role="group" aria-label="Confirmar reinicio">
          <p>¿Quieres desmarcar todos los pasos de esta lista?</p>
          <div className="button-row">
            <button type="button" className="button" onClick={reset}>
              Sí, reiniciar
            </button>
            <button
              type="button"
              className="button button-quiet"
              onClick={() => setConfirmReset(false)}
            >
              Seguir con la lista
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="button button-quiet"
          onClick={() => setConfirmReset(true)}
        >
          Reiniciar la lista
        </button>
      )}
    </section>
  )
}
