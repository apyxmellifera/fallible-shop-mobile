// src/features/auth/types.ts

import type { ID } from '@/features/products/types'

export type UserRole = 'admin' | 'customer' | 'guest'
export type AuthProvider = 'email' | 'google' | 'github'

export interface UserAccount {
  id: ID
  email: string
  firstName: string
  lastName: string
  fullName: string
  phone?: string
  avatar?: string
  role: UserRole
  provider: AuthProvider
  createdAt: string
  updatedAt: string
}

export type AuthUser = UserAccount & { token: string }

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  password: string
  passwordConfirmation: string
  agreeToTerms: boolean
}

export interface OAuthProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  provider: AuthProvider
}