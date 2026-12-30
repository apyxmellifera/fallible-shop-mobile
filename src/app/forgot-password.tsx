// src/app/forgot-password.tsx

import { useRouter } from 'expo-router'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppHeader } from '@/components/layout'
import { ForgotPasswordForm } from '@/features/auth'

const ForgotPassword = () => {
  const router = useRouter()
  const insets = useSafeAreaInsets()

  return (
    <View className="flex-1 page-background">
      <AppHeader title="Reset password" canGoBack={router.canGoBack()} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}>
        <View>
          <ForgotPasswordForm />
        </View>
      </ScrollView>
    </View>
  )
}

export default ForgotPassword