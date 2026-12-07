import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCmsCollections } from '../cms/useCms'
import { formatCurrency, type Product } from '../data'
import { useCart } from '../useCart'
import { Photo } from './shared'

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const { categories } = useCmsCollections()
  const category = categories.find((item) => item.id === product.category)?.name ?? product.category
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-link" aria-label={`Detail ${product.name}`}>
        <Photo src={product.image} alt={product.name} />
        {product.label && <span className="product-label">{product.label}</span>}
      </Link>
      <div className="product-meta">
        <span>{category}</span>
        <span className="product-dot" aria-hidden="true">•</span>
        <span>Buatan lokal</span>
      </div>
      <div className="product-title-row">
        <h3><Link to={`/products/${product.id}`}>{product.name}</Link></h3>
        <button
          className="add-icon"
          type="button"
          onClick={() => add(product)}
          aria-label={`Tambahkan ${product.name} ke pesanan`}
        >
          <Plus size={18} aria-hidden="true" />
        </button>
      </div>
      <p className="product-description">{product.description}</p>
      <div className="price-line">
        <strong>{formatCurrency(product.price)}</strong>
        {product.previousPrice && <del>{formatCurrency(product.previousPrice)}</del>}
      </div>
      <button className="product-add" type="button" onClick={() => add(product)}>
        Tambah ke Pesanan
      </button>
    </article>
  )
}
