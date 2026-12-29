import { Link } from 'react-router-dom'
import { CATEGORY_LABEL } from '../data/site'
import type { Article } from '../types'

type ArticleCardProps = {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="article-card">
      <p className="badge">{CATEGORY_LABEL[article.category]}</p>
      <h3>
        <Link to={`/articulos/${article.slug}`}>{article.title}</Link>
      </h3>
      <p>{article.excerpt}</p>
      <p className="meta">
        {article.publishedLabel} · {article.readingMinutes} min de lectura
      </p>
    </article>
  )
}
