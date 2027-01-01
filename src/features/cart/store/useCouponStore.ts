// src/features/cart/store/couponStore.ts

import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

type CouponState = {
  couponCode: string | null
  setCouponCode: (code: string | null) => void
}

// Holds only the code. The discount is worked out from the current cart, so it can't go stale.
export const useCouponStore = create<CouponState>()(
  persist(
    (set) => ({
      couponCode: null,
      setCouponCode: (code) => set({ couponCode: code }),
    }),
    {
      name: 'cart_coupon',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
)