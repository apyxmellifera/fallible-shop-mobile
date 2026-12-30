// src/features/checkout/components/ShippingMethodSelector.tsx

import { CircleDot, Circle } from 'lucide-react-native'
import { Pressable, Text, View } from 'react-native'
import { SHIPPING_METHODS } from '../constants'
import type { ShippingMethod } from '../types'

type Props = {
  selected: ShippingMethod | null
  onSelect: (method: ShippingMethod) => void
}

export const ShippingMethodSelector = ({ selected, onSelect }: Props) => (
  <View className="gap-3">
    <Text className="text-lg font-bold text-primary">Shipping Method</Text>
    {SHIPPING_METHODS.map((method) => {
      const isSelected = selected?.id === method.id
      return (
        <Pressable
          key={method.id}
          onPress={() => onSelect(method)}
          accessibilityRole="radio"
          accessibilityState={{ checked: isSelected }}
          className={`flex-row items-start gap-3 rounded-lg border-2 p-4 ${
            isSelected ? 'border-brand bg-surface' : 'border-line'
          }`}
        >
          {isSelected ? (
            <CircleDot size={20} color="#2563eb" />
          ) : (
            <Circle size={20} color="#6b7280" />
          )}
          <View className="flex-1 gap-1">
            <Text className="font-semibold text-primary">{method.name}</Text>
            <Text className="text-sm text-tertiary">{method.description}</Text>
          </View>
          <Text className="font-bold text-primary">
            {method.price === 0 ? 'FREE' : `$${method.price.toFixed(2)}`}
          </Text>
        </Pressable>
      )
    })}
  </View>
)