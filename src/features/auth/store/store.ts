// src/features/auth/store.ts

import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { AUTH_STORE_KEY } from '../constants'
import { authService } from '../services/authService'
import type { AuthUser, LoginCredentials, OAuthProfile, SignupData } from '../types'

type AuthState = {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  hydrated: boolean
  login: (credentials: LoginCredentials) => Promise<boolean>
  signup: (data: SignupData) => Promise<boolean>
  loginWithOAuth: (profile: OAuthProfile) => Promise<boolean>
  logout: () => void
  clearError: () => void
}

// Runs one auth action and reports success. Errors are stored for the form to display.
const attempt = async (
  set: (partial: Partial<AuthState>) => void,
  action: () => Promise<AuthUser>,
  fallback: string
): Promise<boolean> => {
  set({ isLoading: true, error: null })
  try {
    const user = await action()
    set({ user, isAuthenticated: true, isLoading: false })
    return true
  } catch (error) {
    set({ isLoading: false, error: error instanceof Error ? error.message : fallback })
    return false
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      hydrated: false,
      login: (credentials) =>
        attempt(set, () => authService.login(credentials), 'Login failed'),
      signup: (data) => attempt(set, () => authService.signup(data), 'Signup failed'),
      loginWithOAuth: (profile) =>
        attempt(set, () => authService.loginWithOAuth(profile), 'Sign-in failed'),
      logout: () => set({ user: null, isAuthenticated: false, error: null }),
      clearError: () => set({ error: null }),
    }),
    {
      name: AUTH_STORE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
      onRehydrateStorage: () => () => {
        useAuthStore.setState({ hydrated: true })
      },
    }
  )
)