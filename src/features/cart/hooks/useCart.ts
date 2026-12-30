// src/features/cart/hooks/useCart.ts

import { useMemo } from 'react'
import { useCartStore } from '../store'
import { calculateCart } from '../utils/calculateCart'

// The single hook the screens use. Totals are derived, never stored.
export const useCart = () => {
  const items = useCartStore((s) => s.items)
  const addToCart = useCartStore((s) => s.addItem)
  const changeQuantity = useCartStore((s) => s.setQuantity)
  const removeFromCart = useCartStore((s) => s.removeItem)
  const clearCart = useCartStore((s) => s.clear)

  const cart = useMemo(() => calculateCart(items), [items])

  return {
    ...cart,
    isEmpty: items.length === 0,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
  }
}

// Total quantity across all lines, for the tab badge
export const useCartItemCount = () =>
  useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0))