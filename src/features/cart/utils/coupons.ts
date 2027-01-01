// src/features/cart/utils/coupons.ts

import { formatCurrency } from '@/utils'
import type { Coupon } from '../types'

export type CouponResult = { ok: true; coupon: Coupon } | { ok: false; error: string }

// Every rule for applying a coupon lives here, so the input and the quick-pick list behave the same
export const validateCoupon = (
  code: string,
  coupons: Coupon[],
  subtotal: number,
  now: Date = new Date()
): CouponResult => {
  const clean = code.trim().toUpperCase()
  if (!clean) return { ok: false, error: 'Please enter a coupon code' }

  const coupon = coupons.find((c) => c.code.toUpperCase() === clean && c.isActive)
  if (!coupon) return { ok: false, error: 'Invalid or inactive coupon code' }

  if (coupon.expiresAt && new Date(coupon.expiresAt) < now) {
    return { ok: false, error: 'This coupon has expired' }
  }

  if (coupon.usageLimit !== undefined && coupon.usageCount >= coupon.usageLimit) {
    return { ok: false, error: 'This coupon has been used up' }
  }

  if (coupon.minOrderAmount && subtotal < coupon.minOrderAmount) {
    return {
      ok: false,
      error: `Minimum order amount is ${formatCurrency(coupon.minOrderAmount)}`,
    }
  }

  return { ok: true, coupon }
}

// Percentage or fixed, capped by maxDiscount, and never more than the subtotal
export const calculateDiscount = (coupon: Coupon, subtotal: number): number => {
  const raw =
    coupon.discountType === 'percentage'
      ? (subtotal * coupon.discountValue) / 100
      : coupon.discountValue
  const capped = coupon.maxDiscount !== undefined ? Math.min(raw, coupon.maxDiscount) : raw
  return Math.round(Math.min(capped, subtotal) * 100) / 100
}