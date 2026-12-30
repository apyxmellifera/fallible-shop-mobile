// src/app/account.tsx

import { ChevronRight, LogOut, Package } from 'lucide-react-native'
import { useState, type ReactNode } from 'react'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppHeader } from '@/components/layout'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { useAuth } from '@/features/auth'
import { AddressSection } from '@/features/user-account/components/AddressSection'
import { PreferencesSection } from '@/features/user-account/components/PreferencesSection'
import { ProfileSection } from '@/features/user-account/components/ProfileSection'
import { useAddresses } from '@/features/user-account/hooks/useAddresses'
import { usePreferences } from '@/features/user-account/hooks/usePreferences'
import { useProfile } from '@/features/user-account/hooks/useProfile'
import { ROUTES, useAppNavigation } from '@/routes'

const LinkRow = ({ label, onPress, icon }: { label: string; onPress: () => void; icon: ReactNode }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    className="flex-row items-center justify-between border-b border-line py-4"
  >
    <View className="flex-row items-center gap-3">
      {icon}
      <Text className="text-base text-primary">{label}</Text>
    </View>
    <ChevronRight size={18} color="#6b7280" />
  </Pressable>
)

const Account = () => {
  const { go, canGoBack } = useAppNavigation()
  const insets = useSafeAreaInsets()
  const { user, isAuthenticated, hydrated, logout } = useAuth()
  const { profile, updateProfile } = useProfile()
  const { addresses, addAddress, deleteAddress, setDefaultAddress } = useAddresses()
  const { preferences, updatePreferences } = usePreferences()
  const [notice, setNotice] = useState<string | null>(null)
  const [isSignOutOpen, setIsSignOutOpen] = useState(false)

  const showNotice = (message: string) => {
    setNotice(message)
    setTimeout(() => setNotice(null), 2000)
  }

  if (!hydrated || !profile || !addresses || !preferences) {
    return (
      <View className="flex-1 page-background">
        <AppHeader title="Account" canGoBack={canGoBack} />
        <Text className="p-6 text-tertiary">Loading your account...</Text>
      </View>
    )
  }

  return (
    <View className="flex-1 page-background">
      <AppHeader title="Account" canGoBack={canGoBack} />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: insets.bottom + 24 }}
      >
        {isAuthenticated ? (
          <Card className="gap-1">
            <Text className="text-lg font-bold text-primary">{user?.fullName}</Text>
            <Text className="text-sm text-tertiary">{user?.email}</Text>
          </Card>
        ) : (
          <Card className="gap-4">
            <Text className="text-lg font-bold text-primary">Sign in to your account</Text>
            <Text className="text-sm text-tertiary">
              Sign in to check out, view your orders, and keep your wishlist.
            </Text>
            <Button label="Log in" size="lg" onPress={() => go(ROUTES.LOGIN)} />
            <Button
              label="Create account"
              variant="outline"
              size="lg"
              onPress={() => go(ROUTES.SIGNUP)}
            />
          </Card>
        )}

        <Card className="gap-1">
          <LinkRow
            label="My Orders"
            icon={<Package size={18} color="#2563eb" />}
            onPress={() => go(ROUTES.ORDERS)}
          />
        </Card>

        {isAuthenticated && (
          <>
            <ProfileSection
              profile={profile}
              onSave={async (next) => {
                await updateProfile(next)
                showNotice('Profile updated successfully')
              }}
            />

            <AddressSection
              addresses={addresses}
              onAdd={async (address) => {
                await addAddress(address)
                showNotice('Address added successfully')
              }}
              onDelete={async (id) => {
                await deleteAddress(id)
                showNotice('Address deleted successfully')
              }}
              onSetDefault={async (id) => {
                await setDefaultAddress(id)
                showNotice('Default address updated')
              }}
            />
          </>
        )}

        <PreferencesSection
          preferences={preferences}
          onUpdate={async (next) => {
            await updatePreferences(next)
            showNotice('Preferences updated successfully')
          }}
        />

        {isAuthenticated && (
          <Card className="gap-1">
            <LinkRow
              label="Sign out"
              icon={<LogOut size={18} color="#dc2626" />}
              onPress={() => setIsSignOutOpen(true)}
            />
          </Card>
        )}
      </ScrollView>

      {notice && (
        <View
          pointerEvents="none"
          style={{ position: 'absolute', top: insets.top + 80, left: 16, right: 16 }}
          className="rounded-lg bg-green-600 p-3"
        >
          <Text className="text-center text-sm font-medium text-white">{notice}</Text>
        </View>
      )}

      <ConfirmDialog
        isOpen={isSignOutOpen}
        title="Sign out?"
        message="You will need to sign in again to check out."
        confirmText="Sign out"
        cancelText="Cancel"
        isDangerous
        onConfirm={() => {
          logout()
          setIsSignOutOpen(false)
        }}
        onCancel={() => setIsSignOutOpen(false)}
      />
    </View>
  )
}

export default Account