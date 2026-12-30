// src/app/wishlist.tsx

import { useRouter } from 'expo-router'
import { Heart } from 'lucide-react-native'
import { FlatList, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppHeader } from '@/components/layout'
import { Button } from '@/components/ui/Button'
import { useWishlist, WishlistItem } from '@/features/wishlist'
import { ROUTES, productRoute } from '@/routes'

const Wishlist = () => {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { items, removeFromWishlist } = useWishlist()

  return (
    <View className="flex-1 page-background">
      <AppHeader title="Wishlist" canGoBack={router.canGoBack()} />

      {items.length === 0 ? (
        <View className="flex-1 items-center justify-center gap-4 p-6">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-surface">
            <Heart size={40} color="#6b7280" />
          </View>
          <Text className="text-lg font-semibold text-primary">Your wishlist is empty</Text>
          <Text className="max-w-xs text-center text-tertiary">
            Tap the heart on products you love to save them here
          </Text>
          <View className="w-full">
            <Button label="Continue Shopping" size="lg" onPress={() => router.navigate(ROUTES.SHOP)} />
          </View>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: insets.bottom + 24 }}
          renderItem={({ item }) => (
            <WishlistItem
              product={item}
              onOpen={(p) => router.navigate(productRoute(p.id))}
              onRemove={removeFromWishlist}
            />
          )}
        />
      )}
    </View>
  )
}

export default Wishlist