// src/features/cart/store.ts

import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { ID, Product } from '@/features/products/types'
import { CART_STORAGE_KEY, MAX_QUANTITY, MIN_QUANTITY } from '../constants'
import type { CartItem } from '../types'

type CartState = {
  items: CartItem[]
  addItem: (product: Product, quantity?: number) => void
  setQuantity: (id: ID, quantity: number) => void
  removeItem: (id: ID) => void
  clear: () => void
}

const makeItem = (product: Product, quantity: number): CartItem => ({
  id: product.id,
  product,
  quantity,
  price: product.price,
  subtotal: product.price * quantity,
})

// Never below 1, never above the stock on hand, never above the global maximum
const clampQuantity = (product: Product, quantity: number) =>
  Math.max(MIN_QUANTITY, Math.min(MAX_QUANTITY, product.stock, quantity))

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product, quantity = 1) =>
        set((state) => {
          if (!product.isInStock) return state

          const existing = state.items.find((i) => i.id === product.id)
          if (existing) {
            const next = clampQuantity(product, existing.quantity + quantity)
            return {
              items: state.items.map((i) =>
                i.id === product.id ? makeItem(product, next) : i
              ),
            }
          }
          return { items: [...state.items, makeItem(product, clampQuantity(product, quantity))] }
        }),

      setQuantity: (id, quantity) =>
        set((state) => {
          const item = state.items.find((i) => i.id === id)
          if (!item) return state
          if (quantity < MIN_QUANTITY) {
            return { items: state.items.filter((i) => i.id !== id) }
          }
          return {
            items: state.items.map((i) =>
              i.id === id ? makeItem(item.product, clampQuantity(item.product, quantity)) : i
            ),
          }
        }),

      removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      clear: () => set({ items: [] }),
    }),
    {
      name: CART_STORAGE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
)