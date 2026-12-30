// src/app/category.tsx

import { useLocalSearchParams, useRouter } from 'expo-router'
import {
  CheckSquare,
  Circle,
  CircleDot,
  LayoutGrid,
  List,
  SlidersHorizontal,
  Square,
  X,
} from 'lucide-react-native'
import { useColorScheme } from 'nativewind'
import { useState, type ReactNode } from 'react'
import { FlatList, Modal, Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppHeader } from '@/components/layout'
import { Button } from '@/components/ui/Button'
import { Pagination, ProductCard, ProductSort } from '@/features/products/components'
import { useProducts, type PriceRange } from '@/features/products/hooks/useProducts'
import {
  findCategory,
  findSubcategory,
  type MenuCategory,
  type MenuSubcategory,
} from '@/features/products/utils/categories'
import { GRID_GAP, GRID_PADDING, useGridCellWidth } from '@/features/products/utils/gridLayout'
import { ROUTES, categoryRoute, productRoute } from '@/routes'

type ViewMode = 'grid' | 'list'

const PRICE_OPTIONS: { value: PriceRange; label: string }[] = [
  { value: 'all', label: 'All Prices' },
  { value: 'under500', label: 'Under $500' },
  { value: '500-1000', label: '$500 - $1000' },
  { value: '1000-2000', label: '$1000 - $2000' },
  { value: 'over2000', label: 'Over $2000' },
]

const RATING_OPTIONS: { value: number; label: string }[] = [
  { value: 0, label: 'Any rating' },
  { value: 4.5, label: '4.5 ★ & up' },
]

const CategoryScreen = () => {
  const router = useRouter()
  const { category: categoryParam, subcategory: subcategoryParam } = useLocalSearchParams<{
    category?: string
    subcategory?: string
  }>()

  const category = findCategory(categoryParam)

  if (!category) {
    return (
      <View className="flex-1 page-background">
        <AppHeader title="Category" canGoBack={router.canGoBack()} />
        <View className="flex-1 items-center justify-center gap-4 p-6">
          <Text className="text-lg font-semibold text-primary">Category not found</Text>
          <Pressable onPress={() => router.navigate(ROUTES.SHOP)} accessibilityRole="button">
            <Text className="font-semibold text-brand">Back to Shop</Text>
          </Pressable>
        </View>
      </View>
    )
  }

  const subcategory = findSubcategory(category, subcategoryParam)

  // The key resets filters and view mode when the category or subcategory changes
  return (
    <CategoryContent
      key={`${category.id}-${subcategory?.id ?? 'all'}`}
      category={category}
      subcategory={subcategory}
    />
  )
}

type ContentProps = {
  category: MenuCategory
  subcategory?: MenuSubcategory
}

const CategoryContent = ({ category, subcategory }: ContentProps) => {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const cellWidth = useGridCellWidth()
  const { colorScheme } = useColorScheme()
  const isDark = colorScheme === 'dark'
  const iconColor = isDark ? '#ffffff' : '#111827'
  const mutedColor = isDark ? '#9ca3af' : '#6b7280'

  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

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
    filters,
    updateFilters,
    clearFilters,
    activeFilterCount,
  } = useProducts({ categoryId: category.id, subcategoryId: subcategory?.id })

  const title = subcategory?.name ?? category.name

  // Radio row: one choice from a group
  const radioRow = (label: string, selected: boolean, onPress: () => void) => (
    <Pressable
      key={label}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      className="flex-row items-center gap-3 py-2.5"
    >
      {selected ? (
        <CircleDot size={20} color="#2563eb" />
      ) : (
        <Circle size={20} color={mutedColor} />
      )}
      <Text className="text-base text-primary">{label}</Text>
    </Pressable>
  )

  // Checkbox row: an independent on/off choice
  const checkRow = (label: string, checked: boolean, onPress: () => void) => (
    <Pressable
      key={label}
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      className="flex-row items-center gap-3 py-2.5"
    >
      {checked ? (
        <CheckSquare size={20} color="#2563eb" />
      ) : (
        <Square size={20} color={mutedColor} />
      )}
      <Text className="text-base text-primary">{label}</Text>
    </Pressable>
  )

  const sectionTitle = (text: string): ReactNode => (
    <Text className="mt-5 text-sm font-semibold text-primary">{text}</Text>
  )

  const listHeader = (
    <View className="gap-3 border-b border-line pb-4">
      {/* Breadcrumb */}
      <View className="flex-row flex-wrap items-center gap-1 px-4 pt-3">
        <Pressable onPress={() => router.navigate(ROUTES.SHOP)} accessibilityRole="link">
          <Text className="text-sm text-tertiary">Shop</Text>
        </Pressable>
        <Text className="text-sm text-tertiary">/</Text>
        {subcategory ? (
          <Pressable
            onPress={() => router.navigate(categoryRoute(category.id))}
            accessibilityRole="link"
          >
            <Text className="text-sm text-tertiary">{category.name}</Text>
          </Pressable>
        ) : (
          <Text className="text-sm font-medium text-primary">{category.name}</Text>
        )}
        {subcategory && (
          <>
            <Text className="text-sm text-tertiary">/</Text>
            <Text className="text-sm font-medium text-primary">{subcategory.name}</Text>
          </>
        )}
      </View>

      {/* Filters and sort */}
      <View className="flex-row items-center justify-between gap-3 px-4">
        <Pressable
          onPress={() => setIsFilterOpen(true)}
          accessibilityRole="button"
          accessibilityLabel="Open filters"
          className="flex-row items-center gap-2 rounded-md border border-line px-3 py-2"
        >
          <SlidersHorizontal size={16} color={iconColor} />
          <Text className="text-sm font-medium text-primary">
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </Text>
        </Pressable>
        <ProductSort value={sortBy} onChange={changeSort} />
      </View>

      {/* Count and grid/list toggle */}
      <View className="flex-row items-center justify-between px-4">
        <Text className="text-sm text-tertiary">
          Showing{' '}
          <Text className="font-semibold text-primary">
            {rangeStart}-{rangeEnd}
          </Text>{' '}
          of <Text className="font-semibold text-primary">{totalProducts}</Text> products
        </Text>

        <View className="flex-row overflow-hidden rounded-md border border-line">
          {(['grid', 'list'] as const).map((mode) => {
            const active = viewMode === mode
            const Icon = mode === 'grid' ? LayoutGrid : List
            return (
              <Pressable
                key={mode}
                onPress={() => setViewMode(mode)}
                accessibilityRole="button"
                accessibilityLabel={`${mode} view`}
                accessibilityState={{ selected: active }}
                className={`p-2 ${active ? 'bg-brand' : ''}`}
              >
                <Icon size={16} color={active ? '#ffffff' : iconColor} />
              </Pressable>
            )
          })}
        </View>
      </View>
    </View>
  )

  return (
    <View className="flex-1 page-background">
      <AppHeader title={title} canGoBack={router.canGoBack()} />

      <FlatList
        key={viewMode}
        data={products}
        numColumns={viewMode === 'grid' ? 2 : 1}
        initialNumToRender={4}
        maxToRenderPerBatch={4}
        windowSize={5}
        keyExtractor={(item) => String(item.id)}
        columnWrapperStyle={viewMode === 'grid' ? { gap: GRID_GAP } : undefined}
        contentContainerStyle={{
          padding: GRID_PADDING,
          gap: GRID_GAP,
          paddingBottom: GRID_PADDING + insets.bottom,
        }}
        ListHeaderComponent={listHeader}
        renderItem={({ item }) => {
          const card = (
            <ProductCard
              product={item}
              variant={viewMode}
              onPress={(p) => router.navigate(productRoute(p.id))}
            />
          )
          // Grid cells are fixed-width so a lone last card keeps its column
          return viewMode === 'grid' ? <View style={{ width: cellWidth }}>{card}</View> : card
        }}
        ListEmptyComponent={
          <Text className="py-12 text-center text-tertiary">No products match these filters</Text>
        }
        ListFooterComponent={
          totalPages > 1 ? (
            <Pagination currentPage={currentPage} totalPages={totalPages} onChange={setPage} />
          ) : undefined
        }
      />

      {/* Filter drawer, sliding in from the left like the web version */}
      <Modal
        visible={isFilterOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsFilterOpen(false)}
      >
        <View className="flex-1 flex-row">
          <View
            style={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 12 }}
            className="w-80 max-w-[85%] bg-page px-4"
          >
            <View className="flex-row items-center justify-between border-b border-line pb-3">
              <Text className="text-lg font-bold text-primary">Filters</Text>
              <Pressable
                onPress={() => setIsFilterOpen(false)}
                accessibilityRole="button"
                accessibilityLabel="Close filters"
                hitSlop={8}
              >
                <X size={22} color={iconColor} />
              </Pressable>
            </View>

            <ScrollView className="flex-1">
              {sectionTitle('Price Range')}
              {PRICE_OPTIONS.map((option) =>
                radioRow(option.label, filters.priceRange === option.value, () =>
                  updateFilters({ priceRange: option.value })
                )
              )}

              {sectionTitle('Special Offers')}
              {checkRow('On Sale / Discounted', filters.onSaleOnly, () =>
                updateFilters({ onSaleOnly: !filters.onSaleOnly })
              )}

              {sectionTitle('Availability')}
              {checkRow('In Stock Only', filters.inStockOnly, () =>
                updateFilters({ inStockOnly: !filters.inStockOnly })
              )}

              {sectionTitle('Minimum Rating')}
              {RATING_OPTIONS.map((option) =>
                radioRow(option.label, filters.minRating === option.value, () =>
                  updateFilters({ minRating: option.value })
                )
              )}
            </ScrollView>

            <View className="flex-row gap-3 border-t border-line pt-3">
              <Pressable
                onPress={clearFilters}
                accessibilityRole="button"
                className="flex-1 items-center justify-center rounded-md border border-line py-3"
              >
                <Text className="font-medium text-primary">Clear all</Text>
              </Pressable>
              <View className="flex-1">
                <Button label={`Show ${totalProducts}`} onPress={() => setIsFilterOpen(false)} />
              </View>
            </View>
          </View>

          <Pressable
            className="flex-1 bg-black/50"
            onPress={() => setIsFilterOpen(false)}
            accessibilityLabel="Close filters"
          />
        </View>
      </Modal>
    </View>
  )
}

export default CategoryScreen