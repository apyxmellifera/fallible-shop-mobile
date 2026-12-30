// src/features/wishlist/store.ts

import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Product, ID } from '@/features/products/types'
import { WISHLIST_STORAGE_KEY } from '../constants'

type WishlistState = {
  items: Product[]
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: ID) => void
  clearWishlist: () => void
  isInWishlist: (productId: ID) => boolean
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addToWishlist: (product) => {
        if (get().items.some((item) => item.id === product.id)) return
        set({ items: [...get().items, product] })
      },

      removeFromWishlist: (productId) =>
        set((state) => ({ items: state.items.filter((item) => item.id !== productId) })),

      clearWishlist: () => set({ items: [] }),

      isInWishlist: (productId) => get().items.some((item) => item.id === productId),
    }),
    {
      name: WISHLIST_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
)