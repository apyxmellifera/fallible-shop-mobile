// src/features/user-account/services/accountStorage.ts

import AsyncStorage from '@react-native-async-storage/async-storage'
import { USER_ACCOUNT_STORAGE_KEYS as KEYS } from '../constants'
import type { Address, Profile, UserPreferences } from '../types'

const read = async <T>(key: string, fallback: T): Promise<T> => {
  try {
    const raw = await AsyncStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

const write = (key: string, value: unknown) => AsyncStorage.setItem(key, JSON.stringify(value))

export const getProfile = (fallback: Profile) => read<Profile>(KEYS.PROFILE, fallback)
export const saveProfile = (profile: Profile) => write(KEYS.PROFILE, profile)

export const getAddresses = () => read<Address[]>(KEYS.ADDRESSES, [])
export const saveAddresses = (addresses: Address[]) => write(KEYS.ADDRESSES, addresses)

export const getPreferences = (fallback: UserPreferences) =>
  read<UserPreferences>(KEYS.PREFERENCES, fallback)
export const savePreferences = (prefs: UserPreferences) => write(KEYS.PREFERENCES, prefs)