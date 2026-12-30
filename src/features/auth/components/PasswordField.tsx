// src/features/auth/components/PasswordField.tsx

import { useState, type ComponentProps } from 'react'
import { Pressable, Text, View } from 'react-native'
import { Field } from '@/components/ui/Field'

type Props = Omit<ComponentProps<typeof Field>, 'secureTextEntry'>

// A password input with a show/hide toggle, as on the web
export const PasswordField = (props: Props) => {
  const [visible, setVisible] = useState(false)

  return (
    <View className="gap-1">
      <Field {...props} secureTextEntry={!visible} autoCapitalize="none" />
      <Pressable
        onPress={() => setVisible((v) => !v)}
        accessibilityRole="button"
        className="self-end"
      >
        <Text className="text-sm font-medium text-brand">
          {visible ? 'Hide password' : 'Show password'}
        </Text>
      </Pressable>
    </View>
  )
}