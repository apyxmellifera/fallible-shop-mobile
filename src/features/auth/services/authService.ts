// src/features/auth/services/authService.ts

import AsyncStorage from '@react-native-async-storage/async-storage'
import { AUTH_MESSAGES, AUTH_STORAGE_KEYS, DEMO_CREDENTIALS, DEMO_USER } from '../constants'
import type { AuthUser, LoginCredentials, OAuthProfile, SignupData, UserAccount } from '../types'

// Mock backend, mirroring the web's auth store. Replace the bodies with Laravel calls later.
const wait = (ms = 800) => new Promise((resolve) => setTimeout(resolve, ms))

const readJson = async <T,>(key: string, fallback: T): Promise<T> => {
  try {
    const raw = await AsyncStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

const readAccounts = () => readJson<UserAccount[]>(AUTH_STORAGE_KEYS.ACCOUNTS, [])
const readPasswords = () => readJson<Record<string, string>>(AUTH_STORAGE_KEYS.PASSWORDS, {})
const writeAccounts = (accounts: UserAccount[]) =>
  AsyncStorage.setItem(AUTH_STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts))
const writePasswords = (passwords: Record<string, string>) =>
  AsyncStorage.setItem(AUTH_STORAGE_KEYS.PASSWORDS, JSON.stringify(passwords))

const withToken = (account: UserAccount): AuthUser => ({
  ...account,
  token: `token-${Date.now()}`,
})

export const authService = {
  login: async ({ email, password }: LoginCredentials): Promise<AuthUser> => {
    await wait()
    if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      return withToken(DEMO_USER)
    }
    const accounts = await readAccounts()
    const passwords = await readPasswords()
    const account = accounts.find((a) => a.email === email)
    if (account && passwords[email] === password) return withToken(account)
    throw new Error(AUTH_MESSAGES.INVALID_CREDENTIALS)
  },

  signup: async (data: SignupData): Promise<AuthUser> => {
    await wait()
    const accounts = await readAccounts()
    if (accounts.some((a) => a.email === data.email)) {
      throw new Error(AUTH_MESSAGES.EMAIL_EXISTS)
    }
    const now = new Date().toISOString()
    const account: UserAccount = {
      id: Date.now(),
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      fullName: `${data.firstName} ${data.lastName}`,
      phone: data.phone,
      role: 'customer',
      provider: 'email',
      createdAt: now,
      updatedAt: now,
    }
    await writeAccounts([...accounts, account])
    await writePasswords({ ...(await readPasswords()), [data.email]: data.password })
    return withToken(account)
  },

  loginWithOAuth: async (profile: OAuthProfile): Promise<AuthUser> => {
    await wait(1000)
    const accounts = await readAccounts()
    const existing = accounts.find((a) => a.email === profile.email)
    if (existing) return withToken(existing)

    const now = new Date().toISOString()
    const account: UserAccount = {
      id: Date.now(),
      email: profile.email,
      firstName: profile.firstName,
      lastName: profile.lastName,
      fullName: `${profile.firstName} ${profile.lastName}`,
      role: 'customer',
      provider: profile.provider,
      createdAt: now,
      updatedAt: now,
    }
    await writeAccounts([...accounts, account])
    return withToken(account)
  },

  requestPasswordReset: async (_email: string): Promise<void> => {
    // Reset links need deep linking on mobile. Always resolve, so the response
    // never reveals whether an email is registered, as on the web.
    await wait()
  },
}