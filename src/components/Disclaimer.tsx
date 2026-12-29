import { DISCLAIMER } from '../data/site'

type DisclaimerProps = {
  compact?: boolean
}

export function Disclaimer({ compact = false }: DisclaimerProps) {
  return (
    <aside
      className={compact ? 'disclaimer disclaimer-compact' : 'disclaimer'}
      aria-label="Aviso importante"
    >
      <p className="disclaimer-kicker">Aviso importante</p>
      <p>{DISCLAIMER}</p>
    </aside>
  )
}
