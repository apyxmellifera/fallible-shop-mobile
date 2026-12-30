// src/features/checkout/components/PaymentStep.tsx

import { zodResolver } from '@hookform/resolvers/zod'
import { Banknote, CreditCard, Wallet } from 'lucide-react-native'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { cardSchema } from '../schemas'
import type { CardDetails, PaymentMethod } from '../types'

const EMPTY_CARD: CardDetails = { cardNumber: '', cardName: '', expiryDate: '', cvv: '' }

const METHODS: { value: PaymentMethod; label: string; description: string }[] = [
  { value: 'card', label: 'Credit / Debit Card', description: 'Pay securely with your card' },
  { value: 'paypal', label: 'PayPal', description: 'Pay with your PayPal account' },
  { value: 'cod', label: 'Cash on Delivery', description: 'Pay when you receive your order' },
]

const CARD_FIELDS: {
  name: keyof CardDetails
  label: string
  placeholder: string
  keyboardType?: 'number-pad' | 'default'
  maxLength?: number
}[] = [
  {
    name: 'cardNumber',
    label: 'Card Number',
    placeholder: '1234 5678 9012 3456',
    keyboardType: 'number-pad',
    maxLength: 19,
  },
  { name: 'cardName', label: 'Name on Card', placeholder: 'John Doe' },
  { name: 'expiryDate', label: 'Expiry Date', placeholder: 'MM/YY', maxLength: 5 },
  { name: 'cvv', label: 'CVV', placeholder: '123', keyboardType: 'number-pad', maxLength: 4 },
]

type Props = {
  initialMethod: PaymentMethod | null
  initialCard: CardDetails | null
  onContinue: (method: PaymentMethod, card?: CardDetails) => void
}

export const PaymentStep = ({ initialMethod, initialCard, onContinue }: Props) => {
  const insets = useSafeAreaInsets()
  const [method, setMethod] = useState<PaymentMethod>(initialMethod ?? 'card')

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CardDetails>({
    resolver: zodResolver(cardSchema),
    defaultValues: initialCard ?? EMPTY_CARD,
  })

  // Card details are only validated and kept for card payments
  const handleContinue = () => {
    if (method === 'card') {
      handleSubmit((card) => onContinue('card', card))()
    } else {
      onContinue(method)
    }
  }

  return (
    // The bottom inset keeps the button above the Android navigation bar,
    // even when the card fields make the step tall
    <View className="gap-6" style={{ paddingBottom: insets.bottom + 32 }}>
      <View className="gap-3">
        <Text className="text-lg font-bold text-primary">Payment Method</Text>
        {METHODS.map((option) => {
          const selected = method === option.value
          const Icon =
            option.value === 'card' ? CreditCard : option.value === 'paypal' ? Wallet : Banknote
          return (
            <Pressable
              key={option.value}
              onPress={() => setMethod(option.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              className={`flex-row items-center gap-3 rounded-lg border-2 p-4 ${
                selected ? 'border-brand bg-surface' : 'border-line'
              }`}
            >
              <Icon size={22} color={selected ? '#2563eb' : '#6b7280'} />
              <View className="flex-1">
                <Text className="font-medium text-primary">{option.label}</Text>
                <Text className="text-sm text-tertiary">{option.description}</Text>
              </View>
            </Pressable>
          )
        })}
      </View>

      {method === 'card' && (
        <View className="gap-4">
          {CARD_FIELDS.map((field) => (
            <Controller
              key={field.name}
              control={control}
              name={field.name}
              render={({ field: { value, onChange, onBlur } }) => (
                <Field
                  label={field.label}
                  placeholder={field.placeholder}
                  required
                  keyboardType={field.keyboardType}
                  maxLength={field.maxLength}
                  autoCapitalize="words"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors[field.name]?.message}
                />
              )}
            />
          ))}
        </View>
      )}

      <Button label="Continue to Review Order" size="lg" onPress={handleContinue} />
    </View>
  )
}