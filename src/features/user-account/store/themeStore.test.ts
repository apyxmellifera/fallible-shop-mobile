import { beforeEach, describe, expect, it } from 'vitest'
import { useThemeStore } from './themeStore'
import { vi } from 'vitest'

vi.mock('nativewind', () => ({
  colorScheme: { set: () => {} },
}))

describe('theme store', () => {
  beforeEach(() => {
    useThemeStore.setState({ theme: 'system' })
  })

  it('defaults to the system theme', () => {
    expect(useThemeStore.getState().theme).toBe('system')
  })

  it('stores the chosen theme', () => {
    useThemeStore.getState().setTheme('dark')
    expect(useThemeStore.getState().theme).toBe('dark')
  })

  it('accepts each of the three preferences', () => {
    const { setTheme } = useThemeStore.getState()
    for (const theme of ['light', 'dark', 'system'] as const) {
      setTheme(theme)
      expect(useThemeStore.getState().theme).toBe(theme)
    }
  })
})