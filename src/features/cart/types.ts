// src/features/cart/types.ts

import type { ID, Product } from '@/features/products/types'

export interface CartItem {
  id: ID // same as product.id: one line per product
  product: Product
  quantity: number
  price: number
  subtotal: number
}

export interface Cart {
  items: CartItem[]
  itemCount: number
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  couponCode?: string
}

export interface Coupon {
  id: ID
  code: string
  discountType: 'percentage' | 'fixed'
  discountValue: number
  minOrderAmount?: number
  maxDiscount?: number
  expiresAt?: string
  usageLimit?: number
  usageCount: number
  isActive: boolean
}