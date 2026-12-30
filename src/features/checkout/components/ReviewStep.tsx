// src/features/checkout/components/ReviewStep.tsx

import { Image, Text, View } from 'react-native'
import { Button } from '@/components/ui/Button'
import type { CartItem } from '@/features/cart'
import type { Address, PaymentMethod, ShippingMethod } from '../types'

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  card: 'Credit / Debit Card',
  paypal: 'PayPal',
  cod: 'Cash on Delivery',
}

type Props = {
  items: CartItem[]
  subtotal: number
  tax: number
  discount: number
  shippingAddress: Address
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  isProcessing: boolean
  onPlaceOrder: () => void
}

const Row = ({ label, value, bold = false }: { label: string; value: string; bold?: boolean }) => (
  <View className="flex-row justify-between">
    <Text className={bold ? 'text-base font-bold text-primary' : 'text-sm text-secondary'}>
      {label}
    </Text>
    <Text className={bold ? 'text-base font-bold text-primary' : 'text-sm text-primary'}>{value}</Text>
  </View>
)

export const ReviewStep = ({
  items,
  subtotal,
  tax,
  discount,
  shippingAddress,
  shippingMethod,
  paymentMethod,
  isProcessing,
  onPlaceOrder,
}: Props) => {
  const total = subtotal + shippingMethod.price + tax - discount

  return (
    <View className="gap-6">
      <View className="gap-3">
        <Text className="text-lg font-bold text-primary">Items</Text>
        {items.map((item) => (
          <View key={String(item.id)} className="flex-row items-center gap-3">
            <Image source={{ uri: item.product.thumbnail }} className="h-14 w-14 rounded-md bg-line" />
            <View className="flex-1">
              <Text numberOfLines={1} className="text-sm font-medium text-primary">
                {item.product.name}
              </Text>
              <Text className="text-xs text-tertiary">Qty: {item.quantity}</Text>
            </View>
            <Text className="text-sm font-semibold text-primary">${item.subtotal.toFixed(2)}</Text>
          </View>
        ))}
      </View>

      <View className="gap-1 rounded-lg bg-surface p-4">
        <Text className="mb-1 font-semibold text-primary">Shipping to</Text>
        <Text className="text-sm text-secondary">
          {shippingAddress.firstName} {shippingAddress.lastName}
        </Text>
        <Text className="text-sm text-secondary">{shippingAddress.street}</Text>
        {shippingAddress.apartment ? (
          <Text className="text-sm text-secondary">{shippingAddress.apartment}</Text>
        ) : null}
        <Text className="text-sm text-secondary">
          {shippingAddress.city}, {shippingAddress.state} {shippingAddress.postalCode}
        </Text>
        <Text className="text-sm text-secondary">{shippingAddress.country}</Text>
        <Text className="mt-2 text-sm text-secondary">
          {shippingMethod.name} · {shippingMethod.estimatedDays}
        </Text>
        <Text className="text-sm text-secondary">Paid by {PAYMENT_LABELS[paymentMethod]}</Text>
      </View>

      <View className="gap-2 border-t border-line pt-4">
        <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
        <Row
          label="Shipping"
          value={shippingMethod.price === 0 ? 'FREE' : `$${shippingMethod.price.toFixed(2)}`}
        />
        <Row label="Tax" value={`$${tax.toFixed(2)}`} />
        {discount > 0 && <Row label="Discount" value={`-$${discount.toFixed(2)}`} />}
        <View className="my-1 border-t border-line" />
        <Row label="Total" value={`$${total.toFixed(2)}`} bold />
      </View>

      <Button
        label={isProcessing ? 'Processing...' : 'Place Order'}
        size="lg"
        disabled={isProcessing}
        onPress={onPlaceOrder}
      />
    </View>
  )
}