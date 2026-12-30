// src/features/cart/utils/calculateCart.ts

import type { Cart, CartItem } from '../types'
import { SHIPPING_COST, SHIPPING_THRESHOLD, TAX_RATE } from '../constants'

const round2 = (n: number) => Math.round(n * 100) / 100

// Pure function: no store, no UI. An empty cart costs nothing, including shipping.
export const calculateCart = (items: CartItem[], discount = 0): Cart => {
  if (items.length === 0) {
    return { items, itemCount: 0, subtotal: 0, tax: 0, shipping: 0, discount: 0, total: 0 }
  }

  const itemCount = items.reduce((n, i) => n + i.quantity, 0)
  const subtotal = round2(items.reduce((sum, i) => sum + i.subtotal, 0))
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const tax = round2(subtotal * TAX_RATE)
  const total = round2(subtotal + shipping + tax - discount)

  return { items, itemCount, subtotal, tax, shipping, discount, total }
}