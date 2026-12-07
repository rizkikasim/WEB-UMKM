import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCmsPage } from '../cms/useCms'
import { categoryName, formatCurrency, whatsappUrl, type Product } from '../data'
import { useCart } from '../useCart'
import { Photo } from './shared'

function buildOrderMessage(
  items: Array<{ product: Product; quantity: number }>,
  total: number,
  name: string,
  note: string,
) {
  const lines = items.map(
    ({ product, quantity }) =>
      `• ${product.name} x${quantity} | ${formatCurrency(product.price)} / item | ${formatCurrency(product.price * quantity)}`,
  )
  const message = [
    'Halo NUSANTARA GOODS, saya ingin memesan:',
    '',
    ...lines,
    '',
    `Total estimasi: ${formatCurrency(total)}`,
  ]
  if (name.trim()) message.push(`Nama pemesan: ${name.trim()}`)
  if (note.trim()) message.push(`Catatan: ${note.trim()}`)
  message.push('', 'Mohon konfirmasi stok, ongkos kirim, dan metode pembayaran.')
  return message.join('\n')
}

export function OrderDrawer() {
  const { isDrawerOpen, closeDrawer, items, count, subtotal, updateQuantity, remove } = useCart()
  const site = useCmsPage('site')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isDrawerOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [closeDrawer, isDrawerOpen])

  if (!isDrawerOpen) return null

  const checkout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!items.length) return
    window.open(
      whatsappUrl(buildOrderMessage(items, subtotal, name, note), site.whatsapp),
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="order-drawer">
      <button
        className="order-drawer-scrim"
        type="button"
        onClick={closeDrawer}
        aria-label="Tutup ringkasan pesanan"
      />
      <aside
        className="order-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-drawer-title"
      >
        <header className="order-drawer-head">
          <div>
            <span className="eyebrow">Ringkasan</span>
            <h2 id="order-drawer-title">Pesanan Anda</h2>
          </div>
          <button
            ref={closeButtonRef}
            className="order-drawer-close"
            type="button"
            onClick={closeDrawer}
            aria-label="Tutup ringkasan pesanan"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {items.length ? (
          <>
            <div className="order-drawer-lines">
              {items.map(({ product, quantity }) => (
                <article className="order-drawer-line" key={product.id}>
                  <Link
                    className="order-drawer-thumb"
                    to={`/products/${product.id}`}
                    onClick={closeDrawer}
                    aria-label={`Lihat detail ${product.name}`}
                  >
                    <Photo src={product.image} alt={product.name} />
                  </Link>
                  <div className="order-drawer-line-info">
                    <span>{categoryName(product.category)}</span>
                    <h3>{product.name}</h3>
                    <strong>{formatCurrency(product.price)}</strong>
                    <button className="remove-item" type="button" onClick={() => remove(product.id)}>
                      <Trash2 size={14} aria-hidden="true" /> Hapus
                    </button>
                  </div>
                  <div className="order-drawer-line-side">
                    <div className="quantity-control" aria-label={`Jumlah ${product.name}`}>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label={`Kurangi jumlah ${product.name}`}
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span aria-live="polite">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label={`Tambah jumlah ${product.name}`}
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>
                    <strong className="order-drawer-line-total">
                      {formatCurrency(product.price * quantity)}
                    </strong>
                  </div>
                </article>
              ))}
            </div>
            <form className="order-drawer-foot" onSubmit={checkout}>
              <div className="order-drawer-total">
                <span>{count} item</span>
                <strong>{formatCurrency(subtotal)}</strong>
              </div>
              <label className="order-drawer-field">
                <span>
                  Nama pemesan <em>(opsional)</em>
                </span>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Nama Anda"
                  autoComplete="name"
                />
              </label>
              <label className="order-drawer-field">
                <span>
                  Catatan tambahan <em>(opsional)</em>
                </span>
                <textarea
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  rows={2}
                  placeholder="Level pedas, varian, atau catatan pengiriman"
                />
              </label>
              <button className="button button-green order-drawer-submit" type="submit">
                Pesan via WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
              </button>
              <Link className="order-drawer-cart-link" to="/cart" onClick={closeDrawer}>
                Lihat halaman keranjang
              </Link>
            </form>
          </>
        ) : (
          <div className="empty-state order-drawer-empty">
            <ShoppingBag size={32} aria-hidden="true" />
            <h2>Keranjang masih kosong.</h2>
            <p>Tambahkan produk untuk melihat ringkasan pesanan di sini.</p>
            <Link className="button button-green" to="/products" onClick={closeDrawer}>
              Lihat produk
            </Link>
          </div>
        )}
      </aside>
    </div>
  )
}
