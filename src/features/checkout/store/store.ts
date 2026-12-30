// src/features/checkout/store.ts

import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Address, CardDetails, PaymentMethod, ShippingMethod } from '../types'

type CheckoutState = {
  shippingAddress: Address | null
  shippingMethod: ShippingMethod | null
  paymentMethod: PaymentMethod | null
  // Kept in memory only: never persisted, as on the web
  cardDetails: CardDetails | null
  setShippingAddress: (address: Address) => void
  setShippingMethod: (method: ShippingMethod) => void
  setPaymentMethod: (method: PaymentMethod) => void
  setCardDetails: (details: CardDetails | null) => void
  resetCheckout: () => void
}

const initialState = {
  shippingAddress: null,
  shippingMethod: null,
  paymentMethod: null,
  cardDetails: null,
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      ...initialState,
      setShippingAddress: (address) => set({ shippingAddress: address }),
      setShippingMethod: (method) => set({ shippingMethod: method }),
      setPaymentMethod: (method) => set({ paymentMethod: method }),
      setCardDetails: (details) => set({ cardDetails: details }),
      resetCheckout: () => set(initialState),
    }),
    {
      name: 'checkout-state',
      storage: createJSONStorage(() => AsyncStorage),
      // Card details are excluded from persistence
      partialize: (state) => ({
        shippingAddress: state.shippingAddress,
        shippingMethod: state.shippingMethod,
        paymentMethod: state.paymentMethod,
      }),
    }
  )
)