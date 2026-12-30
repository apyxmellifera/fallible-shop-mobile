// src/features/auth/components/OAuthButtons.tsx

import { Pressable, Text, View } from 'react-native'
import { OAUTH_PROVIDERS, type OAuthProviderId } from '../constants'
import { useAuth } from '../hooks/useAuth'

type Props = { onSuccess: () => void }

export const OAuthButtons = ({ onSuccess }: Props) => {
  const { loginWithProvider, isLoading } = useAuth()

  const signIn = async (id: OAuthProviderId) => {
    const ok = await loginWithProvider(id)
    if (ok) onSuccess()
  }

  return (
    <View className="gap-3">
      <View className="flex-row items-center gap-3">
        <View className="h-px flex-1 bg-line" />
        <Text className="text-sm text-tertiary">Or continue with</Text>
        <View className="h-px flex-1 bg-line" />
      </View>

      <View className="flex-row gap-3">
        {OAUTH_PROVIDERS.map((provider) => (
          <Pressable
            key={provider.id}
            onPress={() => signIn(provider.id)}
            disabled={isLoading}
            accessibilityRole="button"
            className="flex-1 items-center rounded-md border border-line py-3"
          >
            <Text className="font-medium text-primary">{provider.name}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}