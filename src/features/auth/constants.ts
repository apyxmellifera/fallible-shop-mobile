// src/features/auth/constants.ts

import type { UserAccount } from './types'

export const AUTH_STORE_KEY = 'auth-storage'

// Mock backend storage, as on the web. Replaced by Laravel endpoints later.
export const AUTH_STORAGE_KEYS = {
  ACCOUNTS: 'auth_accounts',
  PASSWORDS: 'auth_passwords',
} as const

export const AUTH_RULES = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 128,
  MIN_NAME_LENGTH: 2,
} as const

export const AUTH_MESSAGES = {
  INVALID_EMAIL: 'Please enter a valid email address',
  PASSWORD_TOO_SHORT: `Password must be at least ${AUTH_RULES.MIN_PASSWORD_LENGTH} characters`,
  PASSWORD_TOO_LONG: `Password must not exceed ${AUTH_RULES.MAX_PASSWORD_LENGTH} characters`,
  FIRST_NAME_REQUIRED: `First name must be at least ${AUTH_RULES.MIN_NAME_LENGTH} characters`,
  LAST_NAME_REQUIRED: `Last name must be at least ${AUTH_RULES.MIN_NAME_LENGTH} characters`,
  PASSWORD_MISMATCH: "Passwords don't match",
  CONFIRM_PASSWORD_REQUIRED: 'Please confirm your password',
  AGREE_TERMS: 'You must agree to the Terms of Service',
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_EXISTS: 'User with this email already exists',
} as const

export const DEMO_CREDENTIALS = {
  email: 'demo@fallible.shop',
  password: 'demo1234',
} as const

export const DEMO_USER: UserAccount = {
  id: 1,
  email: DEMO_CREDENTIALS.email,
  firstName: 'Demo',
  lastName: 'User',
  fullName: 'Demo User',
  role: 'customer',
  provider: 'email',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

export const OAUTH_PROVIDERS = [
  { id: 'google', name: 'Google', email: 'user@gmail.com' },
  { id: 'github', name: 'GitHub', email: 'user@github.com' },
] as const

export type OAuthProviderId = (typeof OAUTH_PROVIDERS)[number]['id']