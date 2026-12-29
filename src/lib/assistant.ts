import { ASSISTANT_ENTRIES, type AssistantEntry } from '../data/assistant'

function normalize(value: string): string {
  return value
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[€]/g, ' euros ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function findAssistantAnswers(query: string): AssistantEntry[] {
  const normalized = normalize(query)
  if (!normalized) return []

  const scored = ASSISTANT_ENTRIES.map((entry) => {
    let score = 0
    const labels = [entry.shortLabel, entry.question, ...entry.keywords]

    for (const keyword of labels) {
      const needle = normalize(keyword)
      if (!needle) continue
      if (normalized.includes(needle)) {
        score += Math.max(needle.length, 3)
      } else if (normalized.length >= 4 && needle.includes(normalized)) {
        score += 2
      }
    }

    return { entry, score }
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  return scored.slice(0, 2).map((item) => item.entry)
}
