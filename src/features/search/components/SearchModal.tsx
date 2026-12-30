// src/features/search/components/SearchModal.tsx

import { useRouter } from 'expo-router'
import { Clock, Search, X } from 'lucide-react-native'
import { useEffect, useRef, type ComponentRef } from 'react'
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { Product } from '@/features/products/types'
import { useTheme } from '@/features/user-account/hooks/useTheme'
import { productRoute } from '@/routes'
import { formatCurrency } from '@/utils'
import { useSearch } from '../hooks/useSearch'

type Props = {
  isOpen: boolean
  onClose: () => void
}

const TermChips = ({
  title,
  terms,
  onPick,
}: {
  title: string
  terms: string[]
  onPick: (term: string) => void
}) => {
  if (terms.length === 0) return null
  return (
    <View className="gap-2">
      <Text className="text-sm font-semibold text-primary">{title}</Text>
      <View className="flex-row flex-wrap gap-2">
        {terms.map((term) => (
          <Pressable
            key={term}
            onPress={() => onPick(term)}
            accessibilityRole="button"
            className="rounded-full border border-line px-3 py-1.5"
          >
            <Text className="text-sm text-secondary">{term}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}

const ResultRow = ({ product, onPress }: { product: Product; onPress: () => void }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    className="flex-row items-center gap-3 rounded-lg bg-surface p-3"
  >
    <Image source={{ uri: product.thumbnail }} className="h-16 w-16 rounded-md bg-line" />
    <View className="flex-1 gap-0.5">
      <Text numberOfLines={1} className="font-medium text-primary">
        {product.name}
      </Text>
      {product.brand ? <Text className="text-sm text-tertiary">{product.brand}</Text> : null}
      <Text className="text-base font-bold text-primary">{formatCurrency(product.price)}</Text>
    </View>
  </Pressable>
)

// Mounted only while open, so every opening starts with an empty query
const SearchPanel = ({ onClose }: { onClose: () => void }) => {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { resolvedTheme } = useTheme()
  const mutedColor = resolvedTheme === 'dark' ? '#9ca3af' : '#6b7280'
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null)

  const {
    query,
    search,
    hasQuery,
    isSearching,
    searchResults,
    suggestions,
    recentSearches,
    commitSearch,
    removeRecentSearch,
    clearRecentSearches,
  } = useSearch()

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 150)
    return () => clearTimeout(timer)
  }, [])

  // Picking a term: record it, then run it
  const handleTermSelect = (term: string) => {
    commitSearch(term)
    search(term)
  }

  // Picking a product: record the query, close, and open the product
  const openProduct = (product: Product) => {
    commitSearch(query)
    onClose()
    router.navigate(productRoute(product.id))
  }

  const renderBody = () => {
    if (!hasQuery) {
      return (
        <ScrollView contentContainerStyle={{ gap: 24, paddingBottom: insets.bottom + 24 }}>
          {recentSearches.length > 0 && (
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-2">
                  <Clock size={16} color={mutedColor} />
                  <Text className="text-sm font-semibold text-primary">Recent searches</Text>
                </View>
                <Pressable onPress={clearRecentSearches} accessibilityRole="button">
                  <Text className="text-sm text-brand">Clear all</Text>
                </Pressable>
              </View>
              {recentSearches.map((term) => (
                <View
                  key={term}
                  className="flex-row items-center justify-between border-b border-line py-2"
                >
                  <Pressable onPress={() => handleTermSelect(term)} className="flex-1 py-1">
                    <Text className="text-base text-primary">{term}</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => removeRecentSearch(term)}
                    accessibilityLabel={`Remove ${term} from recent searches`}
                    hitSlop={8}
                  >
                    <X size={16} color={mutedColor} />
                  </Pressable>
                </View>
              ))}
            </View>
          )}
          <TermChips title="Popular searches" terms={suggestions} onPick={handleTermSelect} />
        </ScrollView>
      )
    }

    if (isSearching) {
      return (
        <View className="items-center py-12">
          <ActivityIndicator color="#2563eb" />
        </View>
      )
    }

    if (searchResults.length > 0) {
      return (
        <FlatList
          data={searchResults}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ gap: 12, paddingBottom: insets.bottom + 24 }}
          ListHeaderComponent={
            <View className="gap-3 pb-3">
              <Text className="text-sm text-tertiary">
                Found {searchResults.length} {searchResults.length === 1 ? 'product' : 'products'}
              </Text>
              <TermChips title="Related" terms={suggestions} onPick={handleTermSelect} />
            </View>
          }
          renderItem={({ item }) => <ResultRow product={item} onPress={() => openProduct(item)} />}
        />
      )
    }

    return (
      <ScrollView contentContainerStyle={{ gap: 24, paddingVertical: 24 }}>
        <Text className="text-center text-base text-tertiary">
          No products found for "{query.trim()}"
        </Text>
        <TermChips title="Did you mean" terms={suggestions} onPick={handleTermSelect} />
      </ScrollView>
    )
  }

  return (
    <View className="flex-1 page-background" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center gap-3 px-4 pb-3">
        <View className="h-11 flex-1 flex-row items-center gap-2 rounded-lg bg-surface px-3">
          <Search size={18} color={mutedColor} />
          <TextInput
            ref={inputRef}
            value={query}
            onChangeText={search}
            placeholder="Search products"
            placeholderTextColor={mutedColor}
            returnKeyType="search"
            autoCorrect={false}
            accessibilityLabel="Search products"
            className="flex-1 text-base text-primary"
          />
          {hasQuery && (
            <Pressable onPress={() => search('')} accessibilityLabel="Clear search" hitSlop={8}>
              <X size={18} color={mutedColor} />
            </Pressable>
          )}
        </View>
        <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close search">
          <Text className="text-base font-semibold text-brand">Cancel</Text>
        </Pressable>
      </View>

      <View className="flex-1 px-4">{renderBody()}</View>
    </View>
  )
}

export const SearchModal = ({ isOpen, onClose }: Props) => (
  <Modal visible={isOpen} animationType="fade" onRequestClose={onClose} statusBarTranslucent>
    {isOpen && <SearchPanel onClose={onClose} />}
  </Modal>
)