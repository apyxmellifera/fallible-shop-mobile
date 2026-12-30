// src/features/auth/hooks/useAuth.ts

import { OAUTH_PROVIDERS, type OAuthProviderId } from '../constants'
import { authService } from '../services/authService'
import { useAuthStore } from '../store'

// The one hook screens use for auth
export const useAuth = () => {
  const user = useAuthStore((s) => s.user)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const isLoading = useAuthStore((s) => s.isLoading)
  const error = useAuthStore((s) => s.error)
  const hydrated = useAuthStore((s) => s.hydrated)
  const login = useAuthStore((s) => s.login)
  const signup = useAuthStore((s) => s.signup)
  const loginWithOAuth = useAuthStore((s) => s.loginWithOAuth)
  const logout = useAuthStore((s) => s.logout)
  const clearError = useAuthStore((s) => s.clearError)

  const loginWithProvider = (providerId: OAuthProviderId) => {
    const provider = OAUTH_PROVIDERS.find((p) => p.id === providerId)
    if (!provider) return Promise.resolve(false)
    return loginWithOAuth({
      id: `${provider.id}-${Date.now()}`,
      email: provider.email,
      firstName: provider.name,
      lastName: 'User',
      provider: provider.id,
    })
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    hydrated,
    login,
    signup,
    loginWithProvider,
    logout,
    clearError,
    requestPasswordReset: authService.requestPasswordReset,
  }
}