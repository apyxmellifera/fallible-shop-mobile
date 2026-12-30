// src/features/user-account/hooks/useTheme.ts

import { useColorScheme } from 'nativewind'
import { useThemeStore, type ThemePreference } from '../store/themeStore'

// The one place the rest of the app reads and changes the theme
export const useTheme = () => {
  const theme = useThemeStore((s) => s.theme)
  const setTheme = useThemeStore((s) => s.setTheme)
  const { colorScheme } = useColorScheme()

  return {
    theme: theme as ThemePreference,
    // What is actually on screen, so icons and colours follow the real scheme
    resolvedTheme: colorScheme === 'dark' ? 'dark' : 'light',
    setTheme,
  }
}