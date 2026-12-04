import { Link } from 'react-router-dom'
import type { Article } from '../data'
import { Photo } from './shared'

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="article-card">
      <Link to={`/blog/${article.id}`} className="article-image">
        <Photo src={article.image} alt={article.title} />
      </Link>
      <div className="article-copy">
        <span>{article.date}</span>
        <h3><Link to={`/blog/${article.id}`}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <Link to={`/blog/${article.id}`} className="article-link">Baca tulisan</Link>
      </div>
    </article>
  )
}
