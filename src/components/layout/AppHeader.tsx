// src/components/layout/AppHeader.tsx

import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingCart,
} from 'lucide-react-native'
import { usePathname, type Href } from 'expo-router'
import { useRef, useState, type ComponentRef } from 'react'
import { Modal, Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCartItemCount } from '@/features/cart'
import type { ID } from '@/features/products/types'
import { menuCategories } from '@/features/products/utils/categories'
import { SearchModal } from '@/features/search'
import { useTheme } from '@/features/user-account/hooks/useTheme'
import { useWishlist } from '@/features/wishlist'
import { ROUTES, categoryRoute, useAppNavigation } from '@/routes'

// Screens that already show the bottom tab bar. The cart is one of its tabs, so the header omits it here.
const TAB_ROUTES: string[] = [ROUTES.HOME, ROUTES.SHOP, ROUTES.CART, ROUTES.ACCOUNT]

// One badge style for every count in the header, so cart and wishlist match
const CountBadge = ({ count }: { count: number }) => {
  if (count <= 0) return null
  return (
    <View className="absolute -right-2 -top-2 min-w-[18px] items-center rounded-full bg-red-600 px-1">
      <Text className="text-[10px] font-bold text-white">{count}</Text>
    </View>
  )
}

type Props = {
  title: string
  canGoBack: boolean
}

export const AppHeader = ({ title, canGoBack }: Props) => {
  const { go, back } = useAppNavigation()
  const pathname = usePathname()
  const insets = useSafeAreaInsets()
  const cartCount = useCartItemCount()
  const { itemCount: wishlistCount } = useWishlist()
  const { resolvedTheme } = useTheme()
  const headerRef = useRef<ComponentRef<typeof View>>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuTop, setMenuTop] = useState(0)
  const [openCategoryId, setOpenCategoryId] = useState<ID | null>(null)

  const isDark = resolvedTheme === 'dark'
  const showCart = !TAB_ROUTES.includes(pathname)

  // Icons take a colour prop, so they need the value here. Everything else uses classes.
  const iconColor = isDark ? '#ffffff' : '#111827'
  const mutedColor = isDark ? '#9ca3af' : '#6b7280'

  // Measure the header on screen, then open the menu directly beneath it
  const openMenu = () => {
    headerRef.current?.measureInWindow((_x, y, _width, height) => {
      setMenuTop(y + height)
      setMenuOpen(true)
    })
  }

  // Close the menu and open the chosen category or subcategory page
  const openTarget = (target: Href) => {
    setMenuOpen(false)
    setOpenCategoryId(null)
    go(target)
  }

  return (
    <View
      ref={headerRef}
      style={{ paddingTop: insets.top + 8 }}
      className="gap-3 border-b border-line bg-page px-4 pb-3"
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-1 flex-row items-center gap-3">
          {canGoBack ? (
            <Pressable
              onPress={back}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              hitSlop={8}
            >
              <ArrowLeft size={24} color={iconColor} />
            </Pressable>
          ) : (
            <Text className="text-xl">🛒</Text>
          )}
          <Text numberOfLines={1} className="flex-shrink text-lg font-bold text-primary">
            {title}
          </Text>
        </View>

        <View className="flex-row items-center gap-4">
          <Pressable
            onPress={() => setSearchOpen(true)}
            accessibilityRole="button"
            accessibilityLabel="Search"
            hitSlop={8}
          >
            <Search size={22} color={iconColor} />
          </Pressable>

          <Pressable
            onPress={() => go(ROUTES.WISHLIST)}
            accessibilityRole="button"
            accessibilityLabel={`Wishlist, ${wishlistCount} items`}
            hitSlop={8}
          >
            <View>
              <Heart size={22} color={iconColor} />
              <CountBadge count={wishlistCount} />
            </View>
          </Pressable>

          {showCart && (
            <Pressable
              onPress={() => go(ROUTES.CART)}
              accessibilityRole="button"
              accessibilityLabel={`Cart, ${cartCount} items`}
              hitSlop={8}
            >
              <View>
                <ShoppingCart size={22} color={iconColor} />
                <CountBadge count={cartCount} />
              </View>
            </Pressable>
          )}

          <Pressable
            onPress={openMenu}
            accessibilityRole="button"
            accessibilityLabel="Open categories"
            hitSlop={8}
          >
            <Menu size={24} color={iconColor} />
          </Pressable>
        </View>
      </View>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Categories dropdown, flush beneath the header like the web version */}
      <Modal
        visible={menuOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuOpen(false)}
      >
        <Pressable className="flex-1 bg-black/50" onPress={() => setMenuOpen(false)}>
          <Pressable
            onPress={() => {}}
            style={{ marginTop: menuTop }}
            className="max-h-[70%] border-b border-line bg-page"
          >
            <ScrollView>
              {menuCategories.map((category) => {
                const isOpen = openCategoryId === category.id
                return (
                  <View key={String(category.id)}>
                    <Pressable
                      onPress={() => setOpenCategoryId(isOpen ? null : category.id)}
                      className="flex-row items-center justify-between border-b border-line px-4 py-3.5"
                    >
                      <Text className="text-base font-semibold text-primary">{category.name}</Text>
                      {isOpen ? (
                        <ChevronDown size={18} color={mutedColor} />
                      ) : (
                        <ChevronRight size={18} color={mutedColor} />
                      )}
                    </Pressable>

                    {isOpen && (
                      <View className="bg-surface">
                        <Pressable
                          onPress={() => openTarget(categoryRoute(category.id))}
                          className="px-8 py-3"
                        >
                          <Text className="text-[15px] font-semibold text-brand">
                            All {category.name}
                          </Text>
                        </Pressable>
                        {category.subcategories.map((sub) => (
                          <Pressable
                            key={String(sub.id)}
                            onPress={() => openTarget(categoryRoute(category.id, sub.id))}
                            className="px-8 py-3"
                          >
                            <Text className="text-[15px] text-primary">{sub.name}</Text>
                          </Pressable>
                        ))}
                      </View>
                    )}
                  </View>
                )
              })}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  )
}