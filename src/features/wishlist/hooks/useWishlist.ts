// src/features/wishlist/hooks/useWishlist.ts

import type { ID, Product } from '@/features/products/types'
import { useWishlistStore } from '../store'

// The one hook screens use. Returns booleans so callers can show feedback.
export const useWishlist = () => {
  const items = useWishlistStore((s) => s.items)
  const addToWishlistStore = useWishlistStore((s) => s.addToWishlist)
  const removeFromWishlistStore = useWishlistStore((s) => s.removeFromWishlist)
  const clearWishlistStore = useWishlistStore((s) => s.clearWishlist)
  const isInWishlist = useWishlistStore((s) => s.isInWishlist)

  const addToWishlist = (product: Product): boolean => {
    if (isInWishlist(product.id)) return false
    addToWishlistStore(product)
    return true
  }

  const removeFromWishlist = (productId: ID): boolean => {
    if (!isInWishlist(productId)) return true
    removeFromWishlistStore(productId)
    return false
  }

  // Returns true when the product is now in the wishlist
  const toggleWishlist = (product: Product): boolean => {
    if (isInWishlist(product.id)) {
      removeFromWishlistStore(product.id)
      return false
    }
    addToWishlistStore(product)
    return true
  }

  const clearWishlist = (): boolean => {
    if (items.length === 0) return false
    clearWishlistStore()
    return true
  }

  return {
    items,
    itemCount: items.length,
    isInWishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
  }
}