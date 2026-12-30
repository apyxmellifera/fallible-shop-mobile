// src/app/(tabs)/index.tsx

import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { useAuth } from '@/features/auth'
import { ROUTES, useAppNavigation } from '@/routes'

const features = [
  {
    icon: 'bug-outline' as const,
    title: 'Intentional Bugs',
    body: 'Discover and document realistic system failures',
  },
  {
    icon: 'lock-closed-outline' as const,
    title: 'Security Flaws',
    body: 'Learn to identify common vulnerabilities',
  },
  {
    icon: 'flask-outline' as const,
    title: 'Testing Practice',
    body: 'Practice manual and automated testing',
  },
]

const Home = () => {
  const { go } = useAppNavigation()
  const insets = useSafeAreaInsets()
  const { isAuthenticated, logout } = useAuth()
  const [isLogoutOpen, setIsLogoutOpen] = useState(false)

  return (
    <View className="flex-1 page-background" style={{ paddingTop: insets.top }}>
      <ScrollView>
        <View className="p-6">
          <View className="items-center pb-10 pt-8">
            <Text className="text-4xl font-bold text-primary">🛒 Fallible Shop</Text>
            <Text className="mt-4 text-center text-base leading-6 text-secondary">
              An intentionally vulnerable e-commerce platform for learning manual testing, security
              concepts, and quality assurance.
            </Text>

            <View className="mt-8 w-full gap-3">
              <Button label="Start Shopping" size="lg" onPress={() => go(ROUTES.SHOP)} />
              {isAuthenticated ? (
                <Button
                  label="Log out"
                  variant="outline"
                  size="lg"
                  onPress={() => setIsLogoutOpen(true)}
                />
              ) : (
                <Button
                  label="Login"
                  variant="outline"
                  size="lg"
                  onPress={() => go(`${ROUTES.LOGIN}?from=${ROUTES.HOME}`)}
                />
              )}
            </View>
          </View>

          <View className="gap-4">
            {features.map((feature) => (
              <Card key={feature.title} className="items-center">
                <Ionicons name={feature.icon} size={36} color="#2563eb" />
                <Text className="mt-2 text-lg font-semibold text-primary">{feature.title}</Text>
                <Text className="mt-1 text-center text-sm text-secondary">{feature.body}</Text>
              </Card>
            ))}
          </View>

          <View className="mt-10 rounded-lg bg-amber-100 p-3">
            <Text className="text-center text-sm font-semibold text-amber-800">
              ⚠ Educational purposes only - Not for production use
            </Text>
          </View>
        </View>
      </ScrollView>

      <ConfirmDialog
        isOpen={isLogoutOpen}
        title="Log out?"
        message="You will need to sign in again to check out."
        confirmText="Log out"
        cancelText="Cancel"
        isDangerous
        onConfirm={() => {
          logout()
          setIsLogoutOpen(false)
        }}
        onCancel={() => setIsLogoutOpen(false)}
      />
    </View>
  )
}

export default Home