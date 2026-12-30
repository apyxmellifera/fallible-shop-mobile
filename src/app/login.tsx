// src/app/login.tsx

import { useLocalSearchParams, useRouter, type Href } from 'expo-router'
import { useEffect, useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppHeader } from '@/components/layout'
import { LoginForm, useAuth } from '@/features/auth'
import { ROUTES } from '@/routes'

const Login = () => {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { from } = useLocalSearchParams<{ from?: string }>()
  const { isAuthenticated, hydrated } = useAuth()
  const redirecting = useRef(false)

  // Only app paths are allowed, so the parameter can't send the user to another site
  const returnTo = from?.startsWith('/') ? from : ROUTES.ACCOUNT

  // Once signed in, leave exactly once. This runs on sign-in and on arrival while already signed in.
  // It calls router directly, not the tap guard, so the redirect can't be dropped.
  useEffect(() => {
    if (!hydrated || !isAuthenticated || redirecting.current) return
    redirecting.current = true
    router.replace(returnTo as Href)
  }, [hydrated, isAuthenticated, returnTo, router])

  return (
    <View className="flex-1 page-background">
      <AppHeader title="Log in" canGoBack={router.canGoBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 48 }}>
        {/* The form stays mounted while the redirect runs, so the screen never goes blank */}
        {hydrated && <LoginForm onSuccess={() => {}} />}
      </ScrollView>
    </View>
  )
}

export default Login