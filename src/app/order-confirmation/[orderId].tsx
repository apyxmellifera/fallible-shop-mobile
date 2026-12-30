// src/app/order-confirmation/[orderId].tsx

import { useLocalSearchParams, useRouter } from 'expo-router'
import { CheckCircle } from 'lucide-react-native'
import { useEffect, useState } from 'react'
import { Alert, ScrollView, Text, View } from 'react-native'
import { AppHeader } from '@/components/layout'
import { Button } from '@/components/ui/Button'
import { generateInvoice, getOrderById, type Order } from '@/features/orders'
import { ROUTES } from '@/routes'

const OrderConfirmation = () => {
  const router = useRouter()
  const { orderId } = useLocalSearchParams<{ orderId: string }>()
  const [order, setOrder] = useState<Order | null | undefined>(undefined)
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    getOrderById(orderId).then((found) => setOrder(found))
  }, [orderId])

const downloadInvoice = async () => {
  if (!order || isDownloading) return
  setIsDownloading(true)
  try {
    await generateInvoice(order)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    Alert.alert('Could not create invoice', message)
  } finally {
    setIsDownloading(false)
  }
}

  return (
    <View className="flex-1 page-background">
      <AppHeader title="Order Confirmed" canGoBack={false} />

      {order === undefined && <Text className="p-6 text-tertiary">Loading your order...</Text>}

      {order === null && (
        <View className="flex-1 items-center justify-center gap-4 p-6">
          <Text className="text-lg font-semibold text-primary">Order not found</Text>
          <Button label="Continue shopping" onPress={() => router.navigate(ROUTES.SHOP)} />
        </View>
      )}

      {order && (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
          <View className="items-center gap-3 py-6">
            <CheckCircle size={56} color="#16a34a" />
            <Text className="text-xl font-bold text-primary">Thank you for your order</Text>
            <Text className="text-sm text-tertiary">Order #{order.id}</Text>
          </View>

          <View className="gap-2 rounded-lg bg-surface p-4">
            <Text className="font-semibold text-primary">Delivery</Text>
            <Text className="text-sm text-secondary">
              {order.shippingMethod.name} · {order.shippingMethod.estimatedDays}
            </Text>
            <Text className="text-sm text-secondary">
              {order.shippingAddress.addressLine1}, {order.shippingAddress.city}
            </Text>
          </View>

          <View className="gap-2 rounded-lg bg-surface p-4">
            <Text className="font-semibold text-primary">Total</Text>
            <Text className="text-2xl font-bold text-primary">${order.total.toFixed(2)}</Text>
            <Text className="text-sm text-tertiary">Status: {order.status}</Text>
          </View>

          <Button
            label={isDownloading ? 'Creating invoice...' : 'Download invoice'}
            variant="outline"
            size="lg"
            disabled={isDownloading}
            onPress={downloadInvoice}
          />
          <Button label="Continue shopping" size="lg" onPress={() => router.navigate(ROUTES.SHOP)} />
        </ScrollView>
      )}
    </View>
  )
}

export default OrderConfirmation