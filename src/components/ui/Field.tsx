// src/components/ui/Field.tsx

import { Text, TextInput, View, type TextInputProps } from 'react-native'

type Props = TextInputProps & {
  label: string
  error?: string
  required?: boolean
}

export const Field = ({ label, error, required = false, ...inputProps }: Props) => (
  <View className="gap-1">
    <Text className="form-label">
      {label}
      {required ? ' *' : ''}
    </Text>
    <TextInput
      placeholderTextColor="#9ca3af"
      className={`input ${error ? 'input-error' : ''}`}
      {...inputProps}
    />
    {error && <Text className="input-text-error">{error}</Text>}
  </View>
)