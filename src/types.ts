export type CategoryId = 'dia-a-dia' | 'colegio' | 'ayudas' | 'recursos'

export type SourceLink = {
  label: string
  href: string
}

export type ArticleStep = {
  title: string
  detail: string
}

export type ArticleSection = {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  steps?: ArticleStep[]
  note?: string
}

export type Article = {
  slug: string
  title: string
  category: Exclude<CategoryId, 'recursos'>
  excerpt: string
  publishedLabel: string
  verifiedLabel: string
  readingMinutes: number
  summary: string[]
  sections: ArticleSection[]
  sources: SourceLink[]
  podcastScript: string
}

export type SectionInfo = {
  id: CategoryId
  path: string
  title: string
  shortTitle: string
  description: string
}

export type ResourceLink = {
  name: string
  href?: string
  detail: string
  group: string
}

export type ChecklistItem = {
  id: string
  title: string
  detail: string
}
