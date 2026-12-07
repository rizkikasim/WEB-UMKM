import { createContext } from 'react'
import type { Product } from './data'

export type CartLine = { productId: string; quantity: number }

export type CartContextValue = {
  lines: CartLine[]
  count: number
  subtotal: number
  items: Array<{ product: Product; quantity: number }>
  notice: string | null
  setNotice: (message: string | null) => void
  isDrawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  add: (product: Product, quantity?: number) => void
  updateQuantity: (productId: string, quantity: number) => void
  remove: (productId: string) => void
}

export const CartContext = createContext<CartContextValue | null>(null)
