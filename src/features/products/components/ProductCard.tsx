// src/features/products/components/ProductCard.tsx

import { Ionicons } from '@expo/vector-icons'
import { useColorScheme } from 'nativewind'
import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import type { Product } from '../types'

export type ProductCardVariant = 'grid' | 'list'

type Props = {
  product: Product
  onPress: (product: Product) => void
  isWishlisted?: boolean
  onToggleWishlist?: (product: Product) => void
  variant?: ProductCardVariant
}

export const ProductCard = ({
  product,
  onPress,
  isWishlisted = false,
  onToggleWishlist,
  variant = 'grid',
}: Props) => {
  const { colorScheme } = useColorScheme()
  const isDark = colorScheme === 'dark'
  const [pressed, setPressed] = useState(false)

  const isList = variant === 'list'
  const hasDiscount = product.compareAtPrice !== undefined && product.compareAtPrice > product.price
  const discount = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0
  const fullStars = Math.floor(product.rating)

  // Image zoom: the native equivalent of the web's group-hover:scale-105
  const zoom = useSharedValue(1)
  const imageStyle = useAnimatedStyle(() => ({
    transform: [{ scale: zoom.value }],
  }))

  // Same colours as the web: blue-600 in light, blue-400 in dark
  const pressedTitleColor = isDark ? '#60a5fa' : '#2563eb'

  return (
    <Pressable
      onPress={() => onPress(product)}
      onPressIn={() => {
        setPressed(true)
        zoom.value = withTiming(1.05, { duration: 200 })
      }}
      onPressOut={() => {
        setPressed(false)
        zoom.value = withTiming(1, { duration: 200 })
      }}
      style={({ pressed: isPressed }) => [styles.card, isPressed && styles.cardPressed]}
      className={`overflow-hidden rounded-lg bg-surface ${isList ? 'flex-row' : 'flex-1'}`}
    >
      {/* Image: the wrapper clips the zoom so it stays inside the rounded corners */}
      <View className={`overflow-hidden bg-line ${isList ? 'w-28' : 'w-full'}`}>
        <Animated.Image source={{ uri: product.thumbnail }} style={[styles.image, imageStyle]} />

        <View className="absolute left-2 top-2 gap-1">
          {hasDiscount && <Text className="badge-danger">{discount}% OFF</Text>}
          {product.isFeatured && <Text className="badge-primary">Featured</Text>}
          {product.isTrending && <Text className="badge-warning">Trending</Text>}
        </View>

        {/* Heart: a red filled icon when saved, on the same white circle as before */}
        <Pressable
          onPress={() => onToggleWishlist?.(product)}
          accessibilityRole="button"
          accessibilityLabel={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          accessibilityState={{ checked: isWishlisted }}
          hitSlop={8}
          className="absolute right-2 top-2 rounded-full bg-page p-1.5"
        >
          <Ionicons
            name={isWishlisted ? 'heart' : 'heart-outline'}
            size={18}
            color={isWishlisted ? '#dc2626' : '#6b7280'}
          />
        </Pressable>
      </View>

      {/* Details */}
      <View className={isList ? 'min-w-0 flex-1 p-3' : 'min-w-0 p-3'}>
        {product.brand && (
          <Text className="text-[11px] uppercase tracking-wide text-tertiary">{product.brand}</Text>
        )}

        <Text
          numberOfLines={2}
          className="mt-1 text-sm font-medium text-primary"
          style={pressed ? { color: pressedTitleColor } : undefined}
        >
          {product.name}
        </Text>

        {/* Rating: five stars, filled up to the rounded-down rating */}
        <View className="mt-2 flex-row items-center gap-1">
          <View className="flex-row">
            {Array.from({ length: 5 }).map((_, i) => (
              <Ionicons
                key={i}
                name={i < fullStars ? 'star' : 'star-outline'}
                size={12}
                color={i < fullStars ? '#facc15' : '#9ca3af'}
              />
            ))}
          </View>
          <Text className="text-xs text-tertiary">({product.reviewCount})</Text>
        </View>

        {/* Price */}
        <View className="mt-2 flex-row flex-wrap items-baseline gap-x-2">
          <Text className="price">${product.price}</Text>
          {hasDiscount && <Text className="price-compare">${product.compareAtPrice}</Text>}
        </View>

        {!product.isInStock && <Text className="mt-2 text-xs text-red-600">Out of Stock</Text>}

        {isList && product.shortDescription && (
          <Text numberOfLines={2} className="mt-3 text-sm text-secondary">
            {product.shortDescription}
          </Text>
        )}
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    aspectRatio: 1,
  },
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cardPressed: {
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
})