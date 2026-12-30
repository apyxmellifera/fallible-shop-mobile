// src/features/user-account/components/PreferencesSection.tsx

import { Pressable, Switch, Text, View } from 'react-native'
import { Card } from '@/components/ui/Card'
import { useTheme } from '../hooks/useTheme'
import type { ThemePreference } from '../store/themeStore'
import type { UserPreferences } from '../types'

const THEMES: ThemePreference[] = ['light', 'dark', 'system']

type Props = {
  preferences: UserPreferences
  onUpdate: (next: UserPreferences) => Promise<void>
}

export const PreferencesSection = ({ preferences, onUpdate }: Props) => {
  const { theme, setTheme } = useTheme()

  return (
    <Card className="gap-4">
      <Text className="text-lg font-bold text-primary">Preferences</Text>

      <View className="gap-2">
        <Text className="form-label">Theme</Text>
        <View className="flex-row gap-2">
          {THEMES.map((option) => {
            const active = theme === option
            return (
              <Pressable
                key={option}
                onPress={() => setTheme(option)}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
                className={`flex-1 items-center rounded-lg border px-3 py-2 ${
                  active ? 'border-brand bg-brand' : 'border-line'
                }`}
              >
                <Text className={active ? 'font-semibold text-white' : 'text-primary'}>
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </Text>
              </Pressable>
            )
          })}
        </View>
      </View>

      <View className="flex-row items-center justify-between">
        <Text className="text-base text-primary">Email notifications</Text>
        <Switch
          value={preferences.emailNotifications}
          onValueChange={(value) => onUpdate({ ...preferences, emailNotifications: value })}
        />
      </View>

      <View className="flex-row items-center justify-between">
        <Text className="text-base text-primary">SMS notifications</Text>
        <Switch
          value={preferences.smsNotifications}
          onValueChange={(value) => onUpdate({ ...preferences, smsNotifications: value })}
        />
      </View>
    </Card>
  )
}