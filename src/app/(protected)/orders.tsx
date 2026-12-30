// src/app/orders.tsx

import { useFocusEffect, useRouter } from 'expo-router'
import { CheckCircle, Eye, Package, Truck } from 'lucide-react-native'
import { useCallback, useState } from 'react'
import { FlatList, Image, Text, View, Pressable } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppHeader } from '@/components/layout'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ORDER_STATUS } from '@/features/orders/constants'
import { getOrders, type Order, type OrderItem } from '@/features/orders'
import { ROUTES, orderRoute } from '@/routes'
import { formatCurrency, formatDate } from '@/utils'

// Light backgrounds with dark text read on both themes, so one set of classes is enough
const statusStyle = (status: string) => {
  switch (status) {
    case ORDER_STATUS.DELIVERED:
      return { badge: 'border-green-200 bg-green-50', text: 'text-green-700', color: '#16a34a' }
    case ORDER_STATUS.SHIPPED:
      return { badge: 'border-blue-200 bg-blue-50', text: 'text-blue-700', color: '#2563eb' }
    case ORDER_STATUS.PROCESSING:
      return { badge: 'border-yellow-200 bg-yellow-50', text: 'text-yellow-700', color: '#ca8a04' }
    case ORDER_STATUS.CANCELLED:
      return { badge: 'border-red-200 bg-red-50', text: 'text-red-700', color: '#dc2626' }
    default:
      return { badge: 'border-line bg-surface', text: 'text-tertiary', color: '#6b7280' }
  }
}

const StatusIcon = ({ status }: { status: string }) => {
  const { color } = statusStyle(status)
  if (status === ORDER_STATUS.DELIVERED) return <CheckCircle size={16} color={color} />
  if (status === ORDER_STATUS.SHIPPED) return <Truck size={16} color={color} />
  return <Package size={16} color={color} />
}

const OrderCard = ({ order, onView }: { order: Order; onView: () => void }) => {
  const style = statusStyle(order.status)
  const extra = order.items.length - 3

  return (
    <Card className="gap-4">
      {/* Header: number, status, date, and the view action */}
      <View className="flex-row items-start justify-between gap-3 border-b border-line pb-4">
        <View className="flex-1 gap-1">
          <View className="flex-row flex-wrap items-center gap-2">
            <Text className="text-base font-bold text-primary">Order #{order.id}</Text>
            <View
              className={`flex-row items-center gap-1 rounded-full border px-2 py-1 ${style.badge}`}
            >
              <StatusIcon status={order.status} />
              <Text className={`text-xs font-medium capitalize ${style.text}`}>{order.status}</Text>
            </View>
          </View>
          <Text className="text-sm text-tertiary">Placed on {formatDate(order.createdAt)}</Text>
        </View>

        <Pressable
          onPress={onView}
          accessibilityRole="button"
          accessibilityLabel={`View order ${order.id}`}
          className="flex-row items-center gap-1 rounded-md border border-line px-3 py-2"
        >
          <Eye size={14} color="#6b7280" />
          <Text className="text-sm font-medium text-primary">View</Text>
        </Pressable>
      </View>

      {/* Items preview: first three, as on the web */}
      <View className="gap-3">
        {order.items.slice(0, 3).map((item: OrderItem) => (
          <View key={`${String(item.productId)}-${item.name}`} className="flex-row gap-3">
            <Image source={{ uri: item.image }} className="h-16 w-16 rounded-md bg-line" />
            <View className="flex-1 gap-0.5">
              <Text numberOfLines={1} className="text-sm font-medium text-primary">
                {item.name}
              </Text>
              <Text className="text-sm text-tertiary">Quantity: {item.quantity}</Text>
              <Text className="text-sm font-medium text-secondary">
                {formatCurrency(item.price * item.quantity)}
              </Text>
            </View>
          </View>
        ))}
        {extra > 0 && (
          <Text className="text-sm text-tertiary">
            +{extra} more {extra === 1 ? 'item' : 'items'}
          </Text>
        )}
      </View>

      {/* Summary */}
      <View className="flex-row items-center justify-between border-t border-line pt-4">
        <View className="gap-1">
          <Text className="text-sm text-tertiary">
            {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
          </Text>
          <Text className="text-sm text-tertiary">Shipping: {order.shippingMethod?.name}</Text>
        </View>
        <View className="items-end">
          <Text className="text-sm text-tertiary">Total</Text>
          <Text className="text-xl font-bold text-primary">{formatCurrency(order.total)}</Text>
        </View>
      </View>
    </Card>
  )
}

const Orders = () => {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  // null while loading, so the empty state doesn't flash before the data arrives
  const [orders, setOrders] = useState<Order[] | null>(null)

  // Reload every time the screen gains focus, so a new order shows straight away
  useFocusEffect(
    useCallback(() => {
      let active = true
      getOrders().then((list) => {
        if (active) setOrders(list)
      })
      return () => {
        active = false
      }
    }, [])
  )

  const count = orders?.length ?? 0

  return (
    <View className="flex-1 page-background">
      <AppHeader title="My Orders" canGoBack={router.canGoBack()} />

      {orders === null ? (
        <Text className="p-6 text-tertiary">Loading your orders...</Text>
      ) : orders.length === 0 ? (
        <View className="flex-1 items-center justify-center gap-4 p-6">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-surface">
            <Package size={40} color="#6b7280" />
          </View>
          <Text className="text-lg font-semibold text-primary">No orders yet</Text>
          <Text className="text-center text-tertiary">
            When you place orders, they will appear here
          </Text>
          <View className="w-full">
            <Button label="Start Shopping" size="lg" onPress={() => router.navigate(ROUTES.SHOP)} />
          </View>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: insets.bottom + 24 }}
          ListHeaderComponent={
            <Text className="text-sm text-tertiary">
              {count} {count === 1 ? 'order' : 'orders'} placed
            </Text>
          }
          renderItem={({ item }) => (
            <OrderCard order={item} onView={() => router.navigate(orderRoute(item.id))} />
          )}
        />
      )}
    </View>
  )
}

export default Orders