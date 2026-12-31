import { beforeEach, describe, expect, it } from 'vitest'
import type { Product } from '@/features/products/types'
import { useWishlistStore } from './store'

const product = (id: number): Product =>
  ({ id, name: `Product ${id}`, price: 10 }) as Product

describe('wishlist store', () => {
  beforeEach(() => {
    useWishlistStore.setState({ items: [] })
  })

  it('adds a product once', () => {
    const { addToWishlist } = useWishlistStore.getState()
    addToWishlist(product(1))
    addToWishlist(product(1))
    expect(useWishlistStore.getState().items).toHaveLength(1)
  })

  it('reports membership with isInWishlist', () => {
    useWishlistStore.getState().addToWishlist(product(2))
    expect(useWishlistStore.getState().isInWishlist(2)).toBe(true)
    expect(useWishlistStore.getState().isInWishlist(3)).toBe(false)
  })

  it('removes a product by id', () => {
    useWishlistStore.getState().addToWishlist(product(4))
    useWishlistStore.getState().removeFromWishlist(4)
    expect(useWishlistStore.getState().items).toEqual([])
  })

  it('clears every item', () => {
    useWishlistStore.getState().addToWishlist(product(5))
    useWishlistStore.getState().addToWishlist(product(6))
    useWishlistStore.getState().clearWishlist()
    expect(useWishlistStore.getState().items).toEqual([])
  })
})