// src/features/checkout/components/ProgressSteps.tsx

import { Check } from 'lucide-react-native'
import { Text, View } from 'react-native'
import type { CheckoutStep } from '../types'

const STEPS: { key: CheckoutStep; label: string }[] = [
  { key: 'shipping', label: 'Shipping' },
  { key: 'payment', label: 'Payment' },
  { key: 'review', label: 'Review' },
]

export const ProgressSteps = ({ currentStep }: { currentStep: CheckoutStep }) => {
  const currentIndex = STEPS.findIndex((s) => s.key === currentStep)

  return (
    <View className="mb-6 flex-row items-center justify-between">
      {STEPS.map((step, index) => {
        const done = currentIndex > index
        const active = currentIndex === index
        return (
          <View key={step.key} className="flex-1 flex-row items-center">
            <View className="items-center">
              <View
                className={`h-9 w-9 items-center justify-center rounded-full ${
                  done ? 'bg-green-600' : active ? 'bg-brand' : 'bg-line'
                }`}
              >
                {done ? (
                  <Check size={18} color="#ffffff" />
                ) : (
                  <Text className={`font-semibold ${active ? 'text-white' : 'text-secondary'}`}>
                    {index + 1}
                  </Text>
                )}
              </View>
              <Text className={`mt-1 text-xs ${currentIndex >= index ? 'text-primary' : 'text-tertiary'}`}>
                {step.label}
              </Text>
            </View>
            {index < STEPS.length - 1 && (
              <View className={`mx-2 h-1 flex-1 rounded ${done ? 'bg-green-600' : 'bg-line'}`} />
            )}
          </View>
        )
      })}
    </View>
  )
}