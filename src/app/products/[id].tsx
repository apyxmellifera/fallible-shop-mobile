// src/app/products/[id].tsx

import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppHeader } from '@/components/layout'
import { Button } from '@/components/ui/Button'
import { useCart } from '@/features/cart'
import { ImageGallery } from '@/features/products/components/ImageGallery'
import { getProductById } from '@/features/products/mockData'
import type { ProductSpecification } from '@/features/products/types'
import { useWishlist } from '@/features/wishlist'

type Tab = 'description' | 'specifications' | 'reviews'

const TABS: { key: Tab; label: string }[] = [
  { key: 'description', label: 'Description' },
  { key: 'specifications', label: 'Specifications' },
  { key: 'reviews', label: 'Reviews' },
]

const ProductDetail = () => {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { id } = useLocalSearchParams<{ id: string }>()
  const product = getProductById(Number(id))

  const [quantity, setQuantity] = useState(1)
  const [tab, setTab] = useState<Tab>('description')
  const [justAdded, setJustAdded] = useState(false)

  // Briefly show "Added to cart" instead of a toast (toasts are web-only)
  useEffect(() => {
    if (!justAdded) return
    const timer = setTimeout(() => setJustAdded(false), 1500)
    return () => clearTimeout(timer)
  }, [justAdded])

  if (!product) {
    return (
      <View className="flex-1 page-background">
        <AppHeader title="Product" canGoBack={router.canGoBack()} />
        <Text className="p-4 text-primary">Product not found</Text>
      </View>
    )
  }

  const wishlisted = isInWishlist(product.id)
  const hasDiscount = product.compareAtPrice !== undefined && product.compareAtPrice > product.price
  const savePercent = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0
  const fullStars = Math.floor(product.rating)

  const changeQuantity = (delta: number) =>
    setQuantity((q) => Math.min(Math.max(q + delta, 1), product.stock))

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setJustAdded(true)
  }

  return (
    <View className="flex-1 page-background">
      <AppHeader title={product.name} canGoBack={router.canGoBack()} />

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <ImageGallery images={product.images} productName={product.name} />

        <View className="gap-3 p-4">
          {product.brand && (
            <Text className="text-xs uppercase tracking-wide text-tertiary">{product.brand}</Text>
          )}
          <Text className="text-2xl font-bold text-primary">{product.name}</Text>

          <View className="flex-row items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Ionicons
                key={i}
                name={i < fullStars ? 'star' : 'star-outline'}
                size={14}
                color={i < fullStars ? '#facc15' : '#9ca3af'}
              />
            ))}
            <Text className="ml-1 text-sm text-tertiary">
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </Text>
          </View>

          <View className="flex-row flex-wrap items-baseline gap-3">
            <Text className="text-3xl font-bold text-primary">${product.price}</Text>
            {hasDiscount && <Text className="price-compare">${product.compareAtPrice}</Text>}
            {hasDiscount && <Text className="badge-danger">Save {savePercent}%</Text>}
          </View>

          {product.shortDescription && (
            <Text className="text-base text-secondary">{product.shortDescription}</Text>
          )}

          <Text
            className={`text-sm font-medium ${product.isInStock ? 'text-green-600' : 'text-red-600'}`}
          >
            {product.isInStock ? `In stock (${product.stock} available)` : 'Out of stock'}
          </Text>

          <View className="mt-2 flex-row items-center gap-4">
            <Text className="text-sm font-medium text-primary">Quantity</Text>
            <Pressable
              onPress={() => changeQuantity(-1)}
              accessibilityLabel="Decrease quantity"
              className="h-9 w-9 items-center justify-center rounded-md border border-line"
            >
              <Ionicons name="remove" size={18} color="#6b7280" />
            </Pressable>
            <Text className="w-6 text-center text-base font-semibold text-primary">{quantity}</Text>
            <Pressable
              onPress={() => changeQuantity(1)}
              accessibilityLabel="Increase quantity"
              className="h-9 w-9 items-center justify-center rounded-md border border-line"
            >
              <Ionicons name="add" size={18} color="#6b7280" />
            </Pressable>
          </View>
        </View>

        {/* Tabs */}
        <View className="mt-2 flex-row border-b border-line px-4">
          {TABS.map((t) => (
            <Pressable
              key={t.key}
              onPress={() => setTab(t.key)}
              className={`mr-6 pb-3 pt-2 ${tab === t.key ? 'border-b-2 border-brand' : ''}`}
            >
              <Text className={tab === t.key ? 'font-semibold text-brand' : 'text-tertiary'}>
                {t.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <View className="p-4">
          {tab === 'description' && (
            <Text className="text-base leading-6 text-secondary">{product.description}</Text>
          )}

          {tab === 'specifications' &&
            (product.specifications.length > 0 ? (
              product.specifications.map((spec: ProductSpecification) => (
                <View
                  key={spec.label}
                  className="flex-row justify-between gap-4 border-b border-line py-3"
                >
                  <Text className="flex-1 text-sm font-medium text-primary">{spec.label}</Text>
                  <Text className="flex-1 text-right text-sm text-secondary">{spec.value}</Text>
                </View>
              ))
            ) : (
              <Text className="text-tertiary">No specifications available.</Text>
            ))}

          {tab === 'reviews' && (
            <Text className="text-tertiary">
              {product.reviewCount} reviews. The review list comes next, after the cart.
            </Text>
          )}
        </View>
      </ScrollView>

      {/* Bottom action bar: padded by the system inset so it clears the Android navigation bar */}
      <View
        className="flex-row items-center gap-3 border-t border-line bg-page px-4 py-3"
        style={{ paddingBottom: insets.bottom + 12 }}
      >
        <Pressable
          onPress={() => toggleWishlist(product)}
          accessibilityRole="button"
          accessibilityLabel={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="h-12 w-12 items-center justify-center rounded-md border border-line"
        >
          <Ionicons
            name={wishlisted ? 'heart' : 'heart-outline'}
            size={22}
            color={wishlisted ? '#dc2626' : '#6b7280'}
          />
        </Pressable>
        <View className="flex-1">
          <Button
            label={justAdded ? 'Added to cart' : 'Add to cart'}
            size="lg"
            disabled={!product.isInStock}
            onPress={handleAddToCart}
          />
        </View>
      </View>
    </View>
  )
}

export default ProductDetail