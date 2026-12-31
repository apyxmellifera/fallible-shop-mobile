import { describe, expect, it } from 'vitest'
import type { CartItem } from '../types'
import { calculateCart } from './calculateCart'
import { SHIPPING_COST, SHIPPING_THRESHOLD, TAX_RATE } from '../constants'

const item = (subtotal: number, quantity = 1): CartItem =>
  ({
    id: `item-${subtotal}-${quantity}`,
    product: {} as CartItem['product'],
    quantity,
    price: subtotal / quantity,
    subtotal,
  }) as CartItem

describe('calculateCart', () => {
  it('returns all zeros for an empty cart, including shipping', () => {
    expect(calculateCart([])).toEqual({
      items: [],
      itemCount: 0,
      subtotal: 0,
      tax: 0,
      shipping: 0,
      discount: 0,
      total: 0,
    })
  })

  it('charges shipping below the threshold', () => {
    const cart = calculateCart([item(20)])
    expect(cart.shipping).toBe(SHIPPING_COST)
  })

  it('ships free at exactly the threshold', () => {
    const cart = calculateCart([item(SHIPPING_THRESHOLD)])
    expect(cart.shipping).toBe(0)
  })

  it('adds tax on the subtotal', () => {
    const cart = calculateCart([item(100)])
    expect(cart.tax).toBeCloseTo(100 * TAX_RATE, 2)
  })

  it('counts total quantity across lines', () => {
    const cart = calculateCart([item(10, 2), item(30, 3)])
    expect(cart.itemCount).toBe(5)
  })

 it('computes total as subtotal + shipping + tax - discount', () => {
  const cart = calculateCart([item(100)], 10)
  const shipping = cart.shipping // free at this subtotal, so 0
  expect(cart.total).toBe(
    Math.round((100 + shipping + 100 * TAX_RATE - 10) * 100) / 100
  )
})
})