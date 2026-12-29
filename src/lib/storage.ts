import { CHECKLIST_STORAGE_KEY } from '../data/checklist'

export function readChecklistState(): Record<string, boolean> {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return {}
    return parsed as Record<string, boolean>
  } catch {
    return {}
  }
}

export function writeChecklistState(state: Record<string, boolean>): void {
  window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(state))
}
