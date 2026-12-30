// src/app/_layout.tsx

import '../../global.css'
import { Ionicons } from '@expo/vector-icons'
import { useFonts } from 'expo-font'
import { Stack, ThemeProvider, DarkTheme, DefaultTheme } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import * as SystemUI from 'expo-system-ui'
import { useColorScheme, vars } from 'nativewind'
import { useEffect } from 'react'
import { View } from 'react-native'
import { AnimatedSplashOverlay } from '@/components/animated-icon'
import { useThemeStore } from '@/features/user-account/store/themeStore'

SplashScreen.preventAutoHideAsync()

const palettes = {
  light: {
    '--page': '255 255 255',
    '--surface': '249 250 251',
    '--line': '229 231 235',
    '--ink': '17 24 39',
    '--ink-2': '55 65 81',
    '--ink-3': '107 114 128',
  },
  dark: {
    '--page': '3 7 18',
    '--surface': '17 24 39',
    '--line': '55 65 81',
    '--ink': '255 255 255',
    '--ink-2': '229 231 235',
    '--ink-3': '156 163 175',
  },
}

const RootLayout = () => {
  const { colorScheme } = useColorScheme()
  const [fontsLoaded] = useFonts(Ionicons.font)
  const themeHydrated = useThemeStore((s) => s.hydrated)

  const isDark = colorScheme === 'dark'
  const background = isDark ? '#030712' : '#ffffff'

  // The native window behind every screen. Without this, Android shows white during fades.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(background)
  }, [background])

  if (!fontsLoaded || !themeHydrated) return null

  const baseTheme = isDark ? DarkTheme : DefaultTheme
  const navigationTheme = {
    ...baseTheme,
    colors: { ...baseTheme.colors, background },
  }

  return (
    <ThemeProvider value={navigationTheme}>
      <AnimatedSplashOverlay />
      <View
        style={[
          { flex: 1, backgroundColor: background },
          vars(isDark ? palettes.dark : palettes.light),
        ]}
      >
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            contentStyle: { backgroundColor: background },
            freezeOnBlur: false,
          }}
        >
          <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
          <Stack.Screen name="(protected)" options={{ animation: 'fade' }} />
          <Stack.Screen name="login" options={{ animation: 'fade' }} />
          <Stack.Screen name="signup" options={{ animation: 'fade' }} />
          <Stack.Screen name="forgot-password" options={{ animation: 'fade' }} />
          <Stack.Screen name="products/[id]" options={{ animation: 'fade' }} />
          <Stack.Screen name="category" options={{ animation: 'fade' }} />
        </Stack>
      </View>
    </ThemeProvider>
  )
}

export default RootLayout