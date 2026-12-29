import { QUIET_MODE_KEY } from '../data/site'

export function readQuietMode(): boolean {
  if (typeof window === 'undefined') return false
  return window.localStorage.getItem(QUIET_MODE_KEY) === '1'
}

export function writeQuietMode(enabled: boolean): void {
  window.localStorage.setItem(QUIET_MODE_KEY, enabled ? '1' : '0')
  document.documentElement.classList.toggle('quiet-mode', enabled)
}
