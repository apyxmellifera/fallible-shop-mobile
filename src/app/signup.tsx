// src/app/signup.tsx

import { useLocalSearchParams, useRouter, type Href } from 'expo-router'
import { useCallback, useEffect, useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppHeader } from '@/components/layout'
import { SignupForm, useAuth } from '@/features/auth'
import { ROUTES } from '@/routes'

const Signup = () => {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { from } = useLocalSearchParams<{ from?: string }>()
  const { isAuthenticated, hydrated } = useAuth()
  const finished = useRef(false)

  const returnTo = from?.startsWith('/') ? from : undefined

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    if (returnTo) router.replace(returnTo as Href)
    else if (router.canGoBack()) router.back()
    else router.replace(ROUTES.ACCOUNT)
  }, [returnTo, router])

  useEffect(() => {
    if (hydrated && isAuthenticated) finish()
  }, [hydrated, isAuthenticated, finish])

  if (!hydrated) return null

  return (
    <View className="flex-1 page-background">
      <AppHeader title="Create account" canGoBack={router.canGoBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 48 }}>
        <SignupForm onSuccess={finish} />
      </ScrollView>
    </View>
  )
}

export default Signup