// src/features/cart/components/CouponBox.tsx

import { Check, X } from 'lucide-react-native'
import { useState } from 'react'
import { Pressable, Text, TextInput, View } from 'react-native'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/utils'
import { mockCoupons } from '../mockCoupons'
import { useCart } from '../hooks/useCart'

export const CouponBox = () => {
  const { couponCode, applyCoupon, removeCoupon } = useCart()
  const [input, setInput] = useState('')
  const [error, setError] = useState<string | null>(null)

  const apply = (code: string) => {
    const result = applyCoupon(code)
    if (result.ok) {
      setInput('')
      setError(null)
    } else {
      setError(result.error)
    }
  }

  if (couponCode) {
    return (
      <View className="flex-row items-center justify-between rounded-lg border border-line bg-surface p-3">
        <View className="flex-row items-center gap-2">
          <Check size={16} color="#16a34a" />
          <Text className="font-semibold text-primary">{couponCode} applied</Text>
        </View>
        <Pressable onPress={removeCoupon} accessibilityRole="button" accessibilityLabel="Remove coupon" hitSlop={8}>
          <X size={16} color="#6b7280" />
        </Pressable>
      </View>
    )
  }

  const available = mockCoupons.filter((c) => c.isActive)

  return (
    <View className="gap-3 rounded-lg border border-line bg-surface p-3">
      <Text className="text-sm font-semibold text-primary">Coupon code</Text>
      <View className="flex-row items-center gap-2">
        <TextInput
          value={input}
          onChangeText={(value) => {
            setInput(value.toUpperCase())
            setError(null)
          }}
          placeholder="Enter coupon code"
          placeholderTextColor="#9ca3af"
          autoCapitalize="characters"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={() => apply(input)}
          className="input flex-1"
        />
        <View className="w-24">
          <Button label="Apply" variant="outline" size="sm" onPress={() => apply(input)} />
        </View>
      </View>

      {error && <Text className="input-text-error">{error}</Text>}

      <View className="gap-2">
        {available.map((coupon) => (
          <Pressable
            key={coupon.id}
            onPress={() => apply(coupon.code)}
            accessibilityRole="button"
            className="rounded-md border border-line p-2"
          >
            <Text className="font-medium text-primary">{coupon.code}</Text>
            <Text className="text-xs text-tertiary">
              {coupon.discountType === 'percentage'
                ? `${coupon.discountValue}% off`
                : `${formatCurrency(coupon.discountValue)} off`}
              {coupon.minOrderAmount ? ` · Min ${formatCurrency(coupon.minOrderAmount)}` : ''}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}