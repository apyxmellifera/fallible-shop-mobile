// src/test/setup.ts

import { beforeEach, vi } from 'vitest'

// In-memory AsyncStorage: a write is visible to the next read, as on a device.
const memory = new Map<string, string>()

vi.mock('@react-native-async-storage/async-storage', () => ({
  default: {
    getItem: async (key: string) => memory.get(key) ?? null,
    setItem: async (key: string, value: string) => {
      memory.set(key, value)
    },
    removeItem: async (key: string) => {
      memory.delete(key)
    },
    clear: async () => {
      memory.clear()
    },
  },
}))

beforeEach(() => {
  memory.clear()
})