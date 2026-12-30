// src/app/(tabs)/cart.tsx

import { useRouter } from 'expo-router'
import { Minus, Plus, Trash2 } from 'lucide-react-native'
import { useColorScheme } from 'nativewind'
import { FlatList, Image, Pressable, Text, View } from 'react-native'
import { AppHeader } from '@/components/layout'
import { Button } from '@/components/ui/Button'
import { useCart, type CartItem } from '@/features/cart'
import { ROUTES, productRoute } from '@/routes'

const Cart = () => {
  const router = useRouter()
  const { colorScheme } = useColorScheme()
  const isDark = colorScheme === 'dark'
  const iconColor = isDark ? '#ffffff' : '#111827'
  const {
    items,
    isEmpty,
    itemCount,
    subtotal,
    shipping,
    tax,
    discount,
    total,
    changeQuantity,
    removeFromCart,
  } = useCart()

  const renderItem = ({ item }: { item: CartItem }) => (
    <View className="flex-row gap-3 border-b border-line py-4">
      <Pressable onPress={() => router.navigate(productRoute(item.product.id))}>
        <Image source={{ uri: item.product.thumbnail }} className="h-20 w-20 rounded-md bg-line" />
      </Pressable>

      <View className="flex-1 gap-1">
        <Text numberOfLines={2} className="text-sm font-medium text-primary">
          {item.product.name}
        </Text>
        <Text className="text-sm text-tertiary">${item.price.toFixed(2)} each</Text>

        <View className="mt-auto flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <Pressable
              onPress={() => changeQuantity(item.id, item.quantity - 1)}
              accessibilityRole="button"
              accessibilityLabel="Decrease quantity"
              className="h-8 w-8 items-center justify-center rounded-md border border-line"
            >
              <Minus size={16} color={iconColor} />
            </Pressable>
            <Text className="w-6 text-center font-semibold text-primary">{item.quantity}</Text>
            <Pressable
              onPress={() => changeQuantity(item.id, item.quantity + 1)}
              accessibilityRole="button"
              accessibilityLabel="Increase quantity"
              className="h-8 w-8 items-center justify-center rounded-md border border-line"
            >
              <Plus size={16} color={iconColor} />
            </Pressable>
          </View>

          <View className="flex-row items-center gap-3">
            <Text className="font-bold text-primary">${item.subtotal.toFixed(2)}</Text>
            <Pressable
              onPress={() => removeFromCart(item.id)}
              accessibilityRole="button"
              accessibilityLabel="Remove item"
              hitSlop={8}
            >
              <Trash2 size={18} color="#dc2626" />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  )

  return (
    <View className="flex-1 page-background">
      <AppHeader title="Cart" canGoBack={false} />

      {isEmpty ? (
        <View className="flex-1 items-center justify-center gap-4 p-6">
          <Text className="text-lg font-semibold text-primary">Your cart is empty</Text>
          <Text className="text-center text-tertiary">
            Add a product from the shop and it will appear here.
          </Text>
          <View className="w-full">
            <Button label="Continue shopping" onPress={() => router.navigate(ROUTES.SHOP)} />
          </View>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderItem}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          />

          {/* Order summary, pinned above the tab bar */}
          <View className="gap-2 border-t border-line bg-page px-4 py-4">
            <SummaryRow label={`Subtotal (${itemCount} items)`} value={`$${subtotal.toFixed(2)}`} />
            <SummaryRow label="Shipping" value={shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`} />
            <SummaryRow label="Tax" value={`$${tax.toFixed(2)}`} />
            {discount > 0 && <SummaryRow label="Discount" value={`-$${discount.toFixed(2)}`} />}
            <View className="my-1 border-t border-line" />
            <SummaryRow label="Total" value={`$${total.toFixed(2)}`} bold />
            <View className="mt-2">
              <Button label="Checkout" size="lg" onPress={() => router.navigate(ROUTES.CHECKOUT)} />
            </View>
          </View>
        </>
      )}
    </View>
  )
}

const SummaryRow = ({ label, value, bold = false }: { label: string; value: string; bold?: boolean }) => (
  <View className="flex-row justify-between">
    <Text className={bold ? 'text-base font-bold text-primary' : 'text-sm text-secondary'}>
      {label}
    </Text>
    <Text className={bold ? 'text-base font-bold text-primary' : 'text-sm text-primary'}>
      {value}
    </Text>
  </View>
)

export default Cart