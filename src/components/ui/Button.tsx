// src/components/ui/Button.tsx

import { Pressable, Text } from 'react-native'

type Props = {
  label: string
  onPress: () => void
  variant?: 'primary' | 'outline'
  size?: 'sm' | 'lg'
  disabled?: boolean
}

export const Button = ({ label, onPress, variant = 'primary', size, disabled = false }: Props) => {
  const isPrimary = variant === 'primary'
  const sizeClass = size === 'lg' ? 'btn-lg' : size === 'sm' ? 'btn-sm' : ''

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      className={`${isPrimary ? 'btn-primary' : 'btn-outline'} ${sizeClass} ${disabled ? 'opacity-50' : ''}`}
    >
      <Text className={isPrimary ? 'btn-label-primary' : 'btn-label-outline'}>{label}</Text>
    </Pressable>
  )
}