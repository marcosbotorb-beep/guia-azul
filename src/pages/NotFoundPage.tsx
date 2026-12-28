import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="wrap page-block reading-panel">
      <h1>Esta página no está</h1>
      <p>Puede que el enlace esté incompleto. Vuelve al inicio y sigue desde ahí.</p>
      <Link className="button" to="/">
        Volver al inicio
      </Link>
    </div>
  )
}
