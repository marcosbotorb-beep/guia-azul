import { ARTICLES, articleSearchText } from '../data/articles'
import type { Article } from '../types'

export type ArticleFilter = 'todas' | Article['category']

export function filterArticles(
  query: string,
  category: ArticleFilter,
): Article[] {
  const normalized = query.trim().toLocaleLowerCase('es')

  return ARTICLES.filter((article) => {
    const matchesCategory =
      category === 'todas' ? true : article.category === category
    if (!matchesCategory) return false
    if (!normalized) return true
    return articleSearchText(article).includes(normalized)
  })
}
