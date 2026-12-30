// src/components/ui/Card.tsx

import type { ReactNode } from 'react'
import { View } from 'react-native'

type Props = {
  children: ReactNode
  className?: string
}

export const Card = ({ children, className = '' }: Props) => {
  return <View className={`card-base ${className}`}>{children}</View>
}