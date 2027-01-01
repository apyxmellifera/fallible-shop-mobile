// src/features/cart/index.ts

export { useCart, useCartItemCount } from './hooks/useCart'
export { useCartStore, useCouponStore } from './store'
export { calculateCart } from './utils/calculateCart'
export { calculateDiscount, validateCoupon } from './utils/coupons'
export type { Cart, CartItem, Coupon } from './types'