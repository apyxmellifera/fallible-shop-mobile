// src/app/(tabs)/shop.tsx

import { Stack } from 'expo-router'
import { FlatList, Text, View } from 'react-native'
import { AppFooter, AppHeader } from '@/components/layout'
import { ProductCard, ProductSort, Pagination } from '@/features/products/components'
import { useProducts } from '@/features/products/hooks/useProducts'
import { GRID_GAP, GRID_PADDING, useGridCellWidth } from '@/features/products/utils/gridLayout'
import { PRODUCTS_PER_PAGE } from '@/features/products/utils/productQuery'
import { useWishlist } from '@/features/wishlist'
import { productRoute, useAppNavigation } from '@/routes'

const Shop = () => {
  const { go, canGoBack } = useAppNavigation()
  const cellWidth = useGridCellWidth()
  const { items: wishlistItems, isInWishlist, toggleWishlist } = useWishlist()
  const {
    products,
    totalProducts,
    totalPages,
    currentPage,
    rangeStart,
    rangeEnd,
    sortBy,
    changeSort,
    setPage,
  } = useProducts()

  return (
    <View className="flex-1 page-background">
      <Stack.Screen options={{ title: 'Shop' }} />
      <AppHeader title="Shop" canGoBack={canGoBack} />
      <FlatList
        data={products}
        // Cells only redraw when data or extraData changes. The wishlist is not in data,
        // so passing it here makes every card refresh its heart when the wishlist changes.
        extraData={wishlistItems}
        numColumns={2}
        // A full page mounts on the first pass, so the grid never shows 4 cards under a "1-12" header
        initialNumToRender={PRODUCTS_PER_PAGE}
        maxToRenderPerBatch={PRODUCTS_PER_PAGE}
        windowSize={5}
        keyExtractor={(item) => String(item.id)}
        columnWrapperStyle={{ gap: GRID_GAP }}
        contentContainerStyle={{ padding: GRID_PADDING, gap: GRID_GAP }}
        renderItem={({ item }) => (
          <View style={{ width: cellWidth }}>
            <ProductCard
              product={item}
              isWishlisted={isInWishlist(item.id)}
              onToggleWishlist={toggleWishlist}
              onPress={(p) => go(productRoute(p.id))}
            />
          </View>
        )}
        ListHeaderComponent={
          <View className="mb-4 gap-3 border-b border-line pb-4">
            <Text className="text-sm text-tertiary">
              Showing{' '}
              <Text className="font-semibold text-primary">
                {rangeStart}-{rangeEnd}
              </Text>{' '}
              of <Text className="font-semibold text-primary">{totalProducts}</Text> products
            </Text>
            <View className="self-start">
              <ProductSort value={sortBy} onChange={changeSort} />
            </View>
          </View>
        }
        ListEmptyComponent={
          <Text className="py-12 text-center text-tertiary">No products found</Text>
        }
        ListFooterComponent={
          <View>
            {totalPages > 1 && (
              <Pagination currentPage={currentPage} totalPages={totalPages} onChange={setPage} />
            )}
            <AppFooter />
          </View>
        }
      />
    </View>
  )
}

export default Shop