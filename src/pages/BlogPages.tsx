import { ChevronLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useCmsCollections, useCmsPage } from '../cms/useCms'
import type { Article } from '../data'
import { ArticleCard } from '../components/ArticleCard'
import { PageIntro, Photo } from '../components/shared'

export function BlogPage() {
  const content = useCmsPage('blog')
  const { articles } = useCmsCollections()
  return (
    <div className="page-shell">
      <PageIntro
        kicker="Cerita & panduan"
        title={content.title}
        description={content.description}
      />
      {articles.length ? (
        <section className="section-wrap blog-page-list">
          <div className="blog-featured">
            <Link to={`/blog/${articles[0].id}`} className="blog-featured-image">
              <Photo src={articles[0].image} alt={articles[0].title} />
            </Link>
            <div>
              <span className="eyebrow">{articles[0].date}</span>
              <h2><Link to={`/blog/${articles[0].id}`}>{articles[0].title}</Link></h2>
              <p>{articles[0].excerpt}</p>
              <Link className="text-link" to={`/blog/${articles[0].id}`}>Baca tulisan</Link>
            </div>
          </div>
          <div className="article-grid">
            {articles.slice(1).map((article) => <ArticleCard key={article.id} article={article} />)}
          </div>
        </section>
      ) : (
        <div className="section-wrap empty-state">
          <h2>Belum ada tulisan.</h2>
          <p>Artikel baru akan tampil di sini setelah diterbitkan.</p>
        </div>
      )}
    </div>
  )
}

export function BlogDetailPage() {
  const { articles } = useCmsCollections()
  const { id } = useParams()
  const article = articles.find((item) => item.id === id)
  if (!article) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <h1>Tulisan tidak ditemukan.</h1>
          <p>Pilih tulisan yang tersedia di jurnal kami.</p>
          <Link className="button button-green" to="/blog">Kembali ke jurnal</Link>
        </div>
      </div>
    )
  }
  return <ArticleDetail article={article} />
}

function ArticleDetail({ article }: { article: Article }) {
  return (
    <article className="page-shell article-detail">
      <div className="article-detail-header">
        <Link className="back-link" to="/blog"><ChevronLeft size={16} aria-hidden="true" /> Kembali ke cerita</Link>
        <span className="eyebrow">{article.date}</span>
        <h1>{article.title}</h1>
        <p>{article.excerpt}</p>
      </div>
      <Photo src={article.image} alt={article.title} className="article-detail-image" />
      <div className="article-body">
        {article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p className="asset-note">Foto ilustrasi menggunakan gambar stok.</p>
      </div>
      <div className="article-next">
        <h2>Jelajahi pilihan produk kami.</h2>
        <Link className="button button-green" to="/products">Buka katalog</Link>
      </div>
    </article>
  )
}
