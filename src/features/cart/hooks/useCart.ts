// src/features/cart/hooks/useCart.ts

import { useMemo } from 'react'
import { mockCoupons } from '../mockCoupons'
import { useCartStore } from '../store'
import { useCouponStore } from '../store/useCouponStore'
import { calculateCart } from '../utils/calculateCart'
import { calculateDiscount, validateCoupon, type CouponResult } from '../utils/coupons'

// The one hook the screens use. Totals are derived, never stored.
export const useCart = () => {
  const items = useCartStore((s) => s.items)
  const addToCart = useCartStore((s) => s.addItem)
  const changeQuantity = useCartStore((s) => s.setQuantity)
  const removeFromCart = useCartStore((s) => s.removeItem)
  const clearCart = useCartStore((s) => s.clear)
  const couponCode = useCouponStore((s) => s.couponCode)
  const setCouponCode = useCouponStore((s) => s.setCouponCode)

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.subtotal, 0), [items])

  // Re-checked against the current cart, so a coupon stops counting if the subtotal drops below its minimum
  const appliedCoupon = useMemo(() => {
    if (!couponCode) return null
    const result = validateCoupon(couponCode, mockCoupons, subtotal)
    return result.ok ? result.coupon : null
  }, [couponCode, subtotal])

  const cart = useMemo(
    () => calculateCart(items, appliedCoupon ? calculateDiscount(appliedCoupon, subtotal) : 0),
    [items, appliedCoupon, subtotal]
  )

  const applyCoupon = (code: string): CouponResult => {
    const result = validateCoupon(code, mockCoupons, subtotal)
    if (result.ok) setCouponCode(result.coupon.code)
    return result
  }

  const removeCoupon = () => setCouponCode(null)

  return {
    ...cart,
    couponCode: appliedCoupon?.code ?? null,
    isEmpty: items.length === 0,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
  }
}

// Total quantity across all lines, for the tab badge
export const useCartItemCount = () =>
  useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0))