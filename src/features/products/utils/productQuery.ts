// src/features/products/utils/productQuery.ts

import type { Product } from '../types'

export type ProductSortOption =
  | 'newest'
  | 'price-low-high'
  | 'price-high-low'
  | 'popular'
  | 'rating'

export const SORT_OPTIONS: { value: ProductSortOption; label: string }[] = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
]

export const PRODUCTS_PER_PAGE = 12

// Returns a new array, so the source list is never mutated
export const sortProducts = (products: Product[], sortBy: ProductSortOption): Product[] => {
  const sorted = [...products]
  switch (sortBy) {
    case 'price-low-high':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-high-low':
      return sorted.sort((a, b) => b.price - a.price)
    case 'popular':
      return sorted.sort((a, b) => b.reviewCount - a.reviewCount)
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating)
    case 'newest':
    default:
      return sorted.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
  }
}

export const getPageCount = (total: number, perPage = PRODUCTS_PER_PAGE): number =>
  Math.max(1, Math.ceil(total / perPage))

export const paginate = <T>(items: T[], page: number, perPage = PRODUCTS_PER_PAGE): T[] => {
  const start = (page - 1) * perPage
  return items.slice(start, start + perPage)
}