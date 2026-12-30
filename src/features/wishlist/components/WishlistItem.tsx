// src/features/wishlist/components/WishlistItem.tsx

import { Image, Pressable, Text, View } from 'react-native'
import { ShoppingCart, X } from 'lucide-react-native'
import { useCart } from '@/features/cart'
import type { ID, Product } from '@/features/products/types'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/utils'

type Props = {
  product: Product
  onOpen: (product: Product) => void
  onRemove: (productId: ID) => void
}

export const WishlistItem = ({ product, onOpen, onRemove }: Props) => {
  const { addToCart } = useCart()
  const hasDiscount = product.compareAtPrice !== undefined && product.compareAtPrice > product.price

  return (
    <View className="flex-row gap-3 rounded-lg border border-line bg-surface p-3">
      <Pressable onPress={() => onOpen(product)} accessibilityRole="button">
        <Image source={{ uri: product.thumbnail }} className="h-20 w-20 rounded-md bg-line" />
      </Pressable>

      <View className="flex-1 gap-1">
        <Pressable onPress={() => onOpen(product)} accessibilityRole="button">
          <Text numberOfLines={2} className="text-sm font-medium text-primary">
            {product.name}
          </Text>
        </Pressable>
        {product.brand ? <Text className="text-xs text-tertiary">{product.brand}</Text> : null}

        <View className="flex-row items-baseline gap-2">
          <Text className="font-bold text-primary">{formatCurrency(product.price)}</Text>
          {hasDiscount && (
            <Text className="text-xs text-tertiary line-through">
              {formatCurrency(product.compareAtPrice!)}
            </Text>
          )}
        </View>

        <Text className={`text-xs ${product.isInStock ? 'text-green-600' : 'text-red-600'}`}>
          {product.isInStock ? 'In Stock' : 'Out of Stock'}
        </Text>

        <View className="mt-1 flex-row items-center gap-2">
          <View className="flex-1">
            <Button
              label="Add to Cart"
              variant="outline"
              size="sm"
              disabled={!product.isInStock}
              onPress={() => addToCart(product, 1)}
            />
          </View>
          <Pressable
            onPress={() => onRemove(product.id)}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${product.name} from wishlist`}
            hitSlop={8}
            className="p-2"
          >
            <X size={18} color="#dc2626" />
          </Pressable>
        </View>
      </View>
    </View>
  )
}