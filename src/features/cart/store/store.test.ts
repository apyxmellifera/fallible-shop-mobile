import { beforeEach, describe, expect, it } from 'vitest'
import type { Product } from '@/features/products/types'
import { MAX_QUANTITY } from '../constants'
import { useCartStore } from './store'

const product = (overrides: Partial<Product> = {}): Product =>
  ({
    id: 1,
    name: 'Test Product',
    price: 10,
    stock: 5,
    isInStock: true,
    thumbnail: '/t.png',
    ...overrides,
  }) as Product

describe('cart store', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] })
  })

  it('adds a new product as one line', () => {
    useCartStore.getState().addItem(product(), 2)
    const [line] = useCartStore.getState().items
    expect(line.quantity).toBe(2)
    expect(line.subtotal).toBe(20)
  })

  it('merges repeat adds into the same line', () => {
    const { addItem } = useCartStore.getState()
    addItem(product(), 1)
    addItem(product(), 2)
    expect(useCartStore.getState().items).toHaveLength(1)
    expect(useCartStore.getState().items[0].quantity).toBe(3)
  })

  it('ignores products that are out of stock', () => {
    useCartStore.getState().addItem(product({ isInStock: false }))
    expect(useCartStore.getState().items).toEqual([])
  })

  it('caps quantity at stock on hand', () => {
    useCartStore.getState().addItem(product({ stock: 3 }), 10)
    expect(useCartStore.getState().items[0].quantity).toBe(3)
  })

  it('caps quantity at the global maximum', () => {
    useCartStore.getState().addItem(product({ stock: 1000 }), MAX_QUANTITY + 50)
    expect(useCartStore.getState().items[0].quantity).toBe(MAX_QUANTITY)
  })

  it('removes the line when quantity drops below one', () => {
    useCartStore.getState().addItem(product(), 2)
    useCartStore.getState().setQuantity(1, 0)
    expect(useCartStore.getState().items).toEqual([])
  })

  it('updates subtotal when quantity changes', () => {
    useCartStore.getState().addItem(product(), 1)
    useCartStore.getState().setQuantity(1, 4)
    expect(useCartStore.getState().items[0].subtotal).toBe(40)
  })
})