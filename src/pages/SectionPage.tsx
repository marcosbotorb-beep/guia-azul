import { Link } from 'react-router-dom'
import { ArticleCard } from '../components/ArticleCard'
import { getArticlesByCategory } from '../data/articles'
import { SECTIONS } from '../data/site'
import type { Article } from '../types'

type SectionPageProps = {
  category: Article['category']
}

const INTROS: Record<Article['category'], string> = {
  'dia-a-dia':
    'Ideas sencillas para la casa: rutinas, anticipación, menos sobrecarga y descanso de quien cuida. El tono es de familia, no de consulta.',
  colegio:
    'Cómo se organizan los apoyos escolares en Canarias: orientación, aula ordinaria, Proyecto TEA y Aulas Enclave.',
  ayudas:
    'Trámites y ayudas con los datos oficiales a la vista: becas NEAE, grado de discapacidad y más apoyos para las familias.',
}

export function SectionPage({ category }: SectionPageProps) {
  const section = SECTIONS.find((item) => item.id === category)
  const articles = getArticlesByCategory(category)

  if (!section) return null

  return (
    <div className="wrap page-block reading-panel">
      <p className="kicker">Sección</p>
      <h1>{section.title}</h1>
      <p className="hero-lead">{INTROS[category]}</p>
      <div className="article-grid">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
      {category === 'ayudas' ? (
        <p className="section-note">
          Si acabas de empezar, la{' '}
          <Link to="/recursos#lista">lista de primeros pasos y trámites</Link>{' '}
          te ayuda a no perder el hilo.
        </p>
      ) : null}
    </div>
  )
}
