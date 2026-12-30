// src/features/user-account/store/themeStore.ts

import AsyncStorage from '@react-native-async-storage/async-storage'
import { colorScheme } from 'nativewind'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type ThemePreference = 'light' | 'dark' | 'system'

type ThemeState = {
  theme: ThemePreference
  hydrated: boolean
  setTheme: (theme: ThemePreference) => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'system',
      hydrated: false,
      setTheme: (theme) => {
        colorScheme.set(theme)
        set({ theme })
      },
    }),
    {
      name: 'theme-preference',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ theme: state.theme }),
      onRehydrateStorage: () => (state) => {
        if (state) colorScheme.set(state.theme)
        useThemeStore.setState({ hydrated: true })
      },
    }
  )
)