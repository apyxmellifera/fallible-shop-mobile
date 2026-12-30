// src/app/(protected)/_layout.tsx

import { Redirect, Stack, usePathname } from 'expo-router'
import { useColorScheme } from 'nativewind'
import { useAuth } from '@/features/auth'
import { ROUTES } from '@/routes'

// Every screen in this group needs a signed-in user, as the web's requireAuth routes do
const ProtectedLayout = () => {
  const { isAuthenticated, hydrated } = useAuth()
  const pathname = usePathname()
  const { colorScheme } = useColorScheme()
  const background = colorScheme === 'dark' ? '#030712' : '#ffffff'

  if (!hydrated) return null

  // <Redirect> replaces the current entry, so no extra screen is stacked for the sign-in step
  if (!isAuthenticated) {
    return <Redirect href={`${ROUTES.LOGIN}?from=${encodeURIComponent(pathname)}`} />
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        freezeOnBlur: false,
        contentStyle: { backgroundColor: background },
      }}
    />
  )
}

export default ProtectedLayout