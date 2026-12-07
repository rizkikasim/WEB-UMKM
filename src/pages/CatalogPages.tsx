import { useMemo, useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
} from 'lucide-react'
import {
  Link,
  useParams,
  useSearchParams,
} from 'react-router-dom'
import { useCmsCollections, useCmsPage } from '../cms/useCms'
import {
  formatCurrency,
} from '../data'
import { useCart } from '../useCart'
import { ProductCard } from '../components/ProductCard'
import { PageIntro, Photo, SectionTitle, WhatsAppLink } from '../components/shared'

function ProductFilters({
  categories,
  category,
  setCategory,
  search,
  setSearch,
  sort,
  setSort,
}: {
  categories: Array<{ id: string; name: string }>
  category: string
  setCategory: (value: string) => void
  search: string
  setSearch: (value: string) => void
  sort: string
  setSort: (value: string) => void
}) {
  return (
    <div className="product-filters">
      <label className="search-field">
        <span className="filter-caption">Cari</span>
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Nama atau deskripsi"
        />
      </label>
      <label className="filter-field">
        <span className="filter-caption">Kategori</span>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="all">Semua kategori</option>
          {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </label>
      <label className="filter-field">
        <span className="filter-caption">Urutkan</span>
        <select value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="popular">Popularitas (data contoh)</option>
          <option value="price-low">Harga terendah</option>
          <option value="price-high">Harga tertinggi</option>
          <option value="name">Nama A sampai Z</option>
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </label>
    </div>
  )
}

export function ProductsPage() {
  const content = useCmsPage('products')
  const { categories, products } = useCmsCollections()
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') ?? '')
  const [sort, setSort] = useState('popular')
  const category = searchParams.get('category') ?? 'all'
  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('id-ID')
    return products
      .filter((product) => category === 'all' || product.category === category)
      .filter((product) =>
        !term ||
        `${product.name} ${product.description} ${categories.find((item) => item.id === product.category)?.name ?? product.category}`
          .toLocaleLowerCase('id-ID')
          .includes(term),
      )
      .sort((a, b) => {
        if (sort === 'price-low') return a.price - b.price
        if (sort === 'price-high') return b.price - a.price
        if (sort === 'name') return a.name.localeCompare(b.name, 'id')
        return b.popularity - a.popularity
      })
  }, [categories, category, products, search, sort])

  const updateCategory = (value: string) => {
    const params = new URLSearchParams(searchParams)
    if (value === 'all') params.delete('category')
    else params.set('category', value)
    setSearchParams(params)
  }

  return (
    <div className="page-shell">
      <PageIntro
        kicker="Katalog pilihan"
        title={content.title}
        description={content.description}
      />
      <section className="section-wrap catalog-section" aria-label="Daftar produk">
        <div className="catalog-tools">
          <span>{filtered.length} produk dalam katalog contoh</span>
          <ProductFilters
            categories={categories}
            category={category}
            setCategory={updateCategory}
            search={search}
            setSearch={setSearch}
            sort={sort}
            setSort={setSort}
          />
        </div>
        {filtered.length ? (
          <div className="product-grid catalog-grid">
            {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={28} aria-hidden="true" />
            <h2>Belum ada produk yang cocok.</h2>
            <p>Coba kata kunci lain atau tampilkan semua kategori.</p>
            <button
              className="button button-outline"
              type="button"
              onClick={() => {
                setSearch('')
                updateCategory('all')
              }}
            >
              Tampilkan semua produk
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

export function ProductDetailPage() {
  const { categories, products } = useCmsCollections()
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  const category = product
    ? categories.find((item) => item.id === product.category)?.name ?? product.category
    : ''
  const { add } = useCart()
  const [quantity, setQuantity] = useState(1)
  if (!product) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <PackageCheck size={30} aria-hidden="true" />
          <h1>Produk tidak ditemukan.</h1>
          <p>Produk mungkin sudah tidak tersedia di katalog contoh.</p>
          <Link className="button button-green" to="/products">Kembali ke katalog</Link>
        </div>
      </div>
    )
  }
  return (
    <div className="page-shell product-detail-shell">
      <div className="breadcrumbs">
        <Link to="/">Beranda</Link><ChevronRight size={14} aria-hidden="true" />
        <Link to="/products">Produk</Link><ChevronRight size={14} aria-hidden="true" />
        <span>{product.name}</span>
      </div>
      <section className="product-detail">
        <div className="detail-image">
          <Photo src={product.image} alt={product.name} />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{category}</span>
          <h1>{product.name}</h1>
          <p className="detail-description">{product.longDescription}</p>
          <div className="detail-price">
            <strong>{formatCurrency(product.price)}</strong>
            {product.previousPrice && <del>{formatCurrency(product.previousPrice)}</del>}
          </div>
          <p className="availability-note">Harga katalog contoh. Konfirmasi stok dan detail produk melalui WhatsApp.</p>
          <div className="detail-actions">
            <div className="quantity-control" aria-label="Jumlah produk">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                aria-label="Kurangi jumlah"
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <span aria-live="polite">{quantity}</span>
              <button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label="Tambah jumlah">
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>
            <button className="button button-green" type="button" onClick={() => add(product, quantity)}>
              <ShoppingBag size={17} aria-hidden="true" />
              Tambah ke Pesanan
            </button>
          </div>
          <div className="detail-benefits">
            <p><PackageCheck size={18} aria-hidden="true" /> Pengiriman dikonfirmasi saat pemesanan</p>
            <p><Heart size={18} aria-hidden="true" /> Dibuat untuk menemani keseharian</p>
          </div>
          <WhatsAppLink
            className="detail-question"
            message={`Halo NUSANTARA GOODS, saya ingin bertanya tentang ${product.name}.`}
          >
            Tanyakan tentang produk ini
          </WhatsAppLink>
        </div>
      </section>
      <section className="section-wrap related-section">
        <SectionTitle eyebrow="Pilihan lainnya" title="Mungkin Anda juga suka." />
        <div className="product-grid">
          {products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
