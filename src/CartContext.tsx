import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Product } from './data'
import { useCmsCollections } from './cms/useCms'
import { CartContext, type CartLine } from './cart-context'

function readCart(): { lines: CartLine[]; error: boolean } {
  try {
    const saved = window.localStorage.getItem('nusantara-goods-cart')
    if (!saved) return { lines: [], error: false }
    const parsed: unknown = JSON.parse(saved)
    if (!Array.isArray(parsed)) throw new Error('Format keranjang tidak valid')
    const lines = parsed.filter(
      (line): line is CartLine =>
        typeof line?.productId === 'string' &&
        Number.isInteger(line?.quantity) &&
        line.quantity > 0,
    )
    return { lines, error: lines.length !== parsed.length }
  } catch {
    return { lines: [], error: true }
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { products: catalogProducts } = useCmsCollections()
  const [initialCart] = useState(readCart)
  const [lines, setLines] = useState<CartLine[]>(initialCart.lines)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(
    initialCart.error ? 'Data keranjang tidak dapat dibaca. Keranjang baru telah disiapkan.' : null,
  )

  const openDrawer = useCallback(() => setDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  useEffect(() => {
    try {
      window.localStorage.setItem('nusantara-goods-cart', JSON.stringify(lines))
    } catch {
      window.setTimeout(
        () => setNotice('Keranjang tidak dapat disimpan di perangkat ini.'),
        0,
      )
    }
  }, [lines])

  const add = useCallback((product: Product, quantity = 1) => {
    setLines((current) => {
      const existing = current.find((line) => line.productId === product.id)
      return existing
        ? current.map((line) =>
            line.productId === product.id
              ? { ...line, quantity: line.quantity + quantity }
              : line,
          )
        : [...current, { productId: product.id, quantity }]
    })
    setNotice(`${product.name} ditambahkan ke keranjang.`)
    openDrawer()
  }, [openDrawer])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setLines((current) =>
      quantity < 1
        ? current.filter((line) => line.productId !== productId)
        : current.map((line) =>
            line.productId === productId ? { ...line, quantity } : line,
          ),
    )
  }, [])

  const remove = useCallback((productId: string) => {
    setLines((current) => current.filter((line) => line.productId !== productId))
    setNotice('Produk dihapus dari keranjang.')
  }, [])

  const items = useMemo(
    () =>
      lines.flatMap((line) => {
        const product = catalogProducts.find((entry) => entry.id === line.productId)
        return product ? [{ product, quantity: line.quantity }] : []
      }),
    [lines, catalogProducts],
  )
  const count = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  )

  return (
    <CartContext.Provider
      value={{
        lines,
        count,
        subtotal,
        items,
        notice,
        setNotice,
        isDrawerOpen: drawerOpen,
        openDrawer,
        closeDrawer,
        add,
        updateQuantity,
        remove,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
