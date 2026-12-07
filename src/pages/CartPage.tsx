import { useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  ChevronLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCmsPage } from '../cms/useCms'
import {
  categoryName,
  formatCurrency,
  whatsappUrl,
  type Product,
} from '../data'
import { useCart } from '../useCart'
import { PageIntro, Photo } from '../components/shared'

function buildOrderMessage(
  items: Array<{ product: Product; quantity: number }>,
  total: number,
  name: string,
  city: string,
) {
  const lines = items.map(
    ({ product, quantity }) =>
      `• ${product.name} x${quantity} | ${formatCurrency(product.price)} / item | ${formatCurrency(product.price * quantity)}`,
  )
  return [
    'Halo NUSANTARA GOODS, saya ingin melanjutkan pesanan.',
    `Nama: ${name}`,
    `Kota tujuan: ${city}`,
    '',
    'Rincian:',
    ...lines,
    '',
    `Total sementara: ${formatCurrency(total)}`,
    'Mohon konfirmasi stok, ongkir, dan metode pembayaran.',
  ].join('\n')
}

export function CartPage() {
  const content = useCmsPage('cart')
  const site = useCmsPage('site')
  const { items, subtotal, updateQuantity, remove } = useCart()
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [formError, setFormError] = useState('')

  const checkout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!items.length) {
      setFormError('Tambahkan produk sebelum melanjutkan.')
      return
    }
    window.open(
      whatsappUrl(buildOrderMessage(items, subtotal, name, city), site.whatsapp),
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="page-shell">
      <PageIntro
        kicker="Keranjang"
        title={content.title}
        description={content.description}
      />
      <section className="section-wrap cart-layout">
        {items.length ? (
          <>
            <div className="cart-list">
              <div className="cart-list-head"><span>Produk</span><span>Jumlah</span><span>Subtotal</span></div>
              {items.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <Link className="cart-item-image" to={`/products/${product.id}`}>
                    <Photo src={product.image} alt={product.name} />
                  </Link>
                  <div className="cart-item-info">
                    <span>{categoryName(product.category)}</span>
                    <h2><Link to={`/products/${product.id}`}>{product.name}</Link></h2>
                    <strong>{formatCurrency(product.price)}</strong>
                    <button className="remove-item" type="button" onClick={() => remove(product.id)}>
                      <Trash2 size={15} aria-hidden="true" /> Hapus
                    </button>
                  </div>
                  <div className="quantity-control cart-quantity" aria-label={`Jumlah ${product.name}`}>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label={`Kurangi jumlah ${product.name}`}
                    >
                      <Minus size={15} aria-hidden="true" />
                    </button>
                    <span aria-live="polite">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label={`Tambah jumlah ${product.name}`}
                    >
                      <Plus size={15} aria-hidden="true" />
                    </button>
                  </div>
                  <strong className="cart-line-total">{formatCurrency(product.price * quantity)}</strong>
                </article>
              ))} 
              <Link className="continue-shopping" to="/products"><ChevronLeft size={16} aria-hidden="true" /> Lanjut belanja</Link>
            </div>
            <aside className="cart-summary">
              <span className="eyebrow">Ringkasan</span>
              <h2>Pesanan Anda</h2>
              <div className="summary-row"><span>Total item</span><strong>{items.reduce((sum, item) => sum + item.quantity, 0)}</strong></div>
              <div className="summary-row"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
              <p className="summary-note">Ongkos kirim dan ketersediaan akan dikonfirmasi melalui WhatsApp.</p>
              <form className="checkout-form" onSubmit={checkout}>
                <label>
                  Nama pemesan
                  <input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} autoComplete="name" />
                </label>
                <label>
                  Kota tujuan
                  <input value={city} onChange={(event) => setCity(event.target.value)} required minLength={2} autoComplete="address-level2" />
                </label>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <button className="button button-green checkout-button" type="submit">
                  Lanjut checkout WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              </form>
              <p className="checkout-disclaimer">Belum ada pembayaran yang dilakukan di halaman ini.</p>
            </aside>
          </>
        ) : (
          <div className="empty-state cart-empty">
            <ShoppingBag size={32} aria-hidden="true" />
            <h2>Keranjang Anda masih kosong.</h2>
            <p>Pilih produk untuk melihat ringkasan pesanan di sini.</p>
            <Link className="button button-green" to="/products">Lihat produk</Link>
          </div>
        )}
      </section>
    </div>
  )
}
