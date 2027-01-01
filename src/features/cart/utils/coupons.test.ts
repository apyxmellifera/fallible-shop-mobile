// src/features/cart/utils/coupons.test.ts

import { describe, expect, it } from 'vitest'
import type { Coupon } from '../types'
import { calculateDiscount, validateCoupon } from './coupons'

const base = { usageCount: 0, isActive: true } as const

const percent: Coupon = {
  id: 1,
  code: 'TEN',
  discountType: 'percentage',
  discountValue: 10,
  ...base,
} as Coupon

const fixed: Coupon = {
  id: 2,
  code: 'FIVE',
  discountType: 'fixed',
  discountValue: 5,
  minOrderAmount: 50,
  ...base,
} as Coupon

const coupons = [percent, fixed]
const now = new Date('2027-01-01T00:00:00Z')

describe('validateCoupon', () => {
  it('rejects an empty code', () => {
    expect(validateCoupon('  ', coupons, 100, now).ok).toBe(false)
  })

  it('rejects an unknown code', () => {
    expect(validateCoupon('NOPE', coupons, 100, now).ok).toBe(false)
  })

  it('rejects an inactive coupon', () => {
    const inactive = { ...percent, code: 'OFF', isActive: false } as Coupon
    expect(validateCoupon('OFF', [inactive], 100, now).ok).toBe(false)
  })

  it('accepts a valid code regardless of case and spacing', () => {
    const result = validateCoupon(' ten ', coupons, 100, now)
    expect(result.ok).toBe(true)
  })

  it('rejects an expired coupon', () => {
    const expired = { ...percent, expiresAt: '2026-06-01T00:00:00Z' } as Coupon
    expect(validateCoupon('TEN', [expired], 100, now).ok).toBe(false)
  })

  it('rejects a coupon whose usage limit is reached', () => {
    const used = { ...percent, usageLimit: 5, usageCount: 5 } as Coupon
    expect(validateCoupon('TEN', [used], 100, now).ok).toBe(false)
  })

  it('rejects a subtotal below the minimum order amount', () => {
    expect(validateCoupon('FIVE', coupons, 40, now).ok).toBe(false)
  })

  it('accepts a subtotal at the minimum order amount', () => {
    expect(validateCoupon('FIVE', coupons, 50, now).ok).toBe(true)
  })
})

describe('calculateDiscount', () => {
  it('takes a percentage of the subtotal', () => {
    expect(calculateDiscount(percent, 200)).toBe(20)
  })

  it('applies a fixed amount', () => {
    expect(calculateDiscount(fixed, 200)).toBe(5)
  })

  it('caps the discount at maxDiscount', () => {
    const capped = { ...percent, maxDiscount: 15 } as Coupon
    expect(calculateDiscount(capped, 500)).toBe(15)
  })

  it('never discounts more than the subtotal', () => {
    const big = { ...fixed, discountValue: 100 } as Coupon
    expect(calculateDiscount(big, 30)).toBe(30)
  })
})