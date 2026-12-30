// src/features/products/hooks/useProducts.ts

import { useCallback, useMemo, useState } from 'react'
import { mockProducts } from '../mockData'
import type { Product } from '../types'
import {
  PRODUCTS_PER_PAGE,
  getPageCount,
  paginate,
  sortProducts,
  type ProductSortOption,
} from '../utils/productQuery'

export type PriceRange = 'all' | 'under500' | '500-1000' | '1000-2000' | 'over2000'

export type ProductFilters = {
  priceRange: PriceRange
  onSaleOnly: boolean
  inStockOnly: boolean
  minRating: number
}

export const DEFAULT_FILTERS: ProductFilters = {
  priceRange: 'all',
  onSaleOnly: false,
  inStockOnly: false,
  minRating: 0,
}

type Scope = { categoryId?: string | number; subcategoryId?: string | number }

const matchesPrice = (price: number, range: PriceRange) => {
  switch (range) {
    case 'under500':
      return price < 500
    case '500-1000':
      return price >= 500 && price <= 1000
    case '1000-2000':
      return price > 1000 && price <= 2000
    case 'over2000':
      return price > 2000
    default:
      return true
  }
}

const isOnSale = (p: Product) => p.compareAtPrice !== undefined && p.compareAtPrice > p.price

// The only place that knows where products come from.
// When Laravel is connected, replace mockProducts with the API result.
export const useProducts = (scope: Scope = {}) => {
  const { categoryId, subcategoryId } = scope

  const [sortBy, setSortBy] = useState<ProductSortOption>('newest')
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState<ProductFilters>(DEFAULT_FILTERS)

  const inScope = useMemo(
    () =>
      mockProducts.filter(
        (p) =>
          (categoryId === undefined || String(p.category.id) === String(categoryId)) &&
          (subcategoryId === undefined || String(p.subcategory?.id) === String(subcategoryId))
      ),
    [categoryId, subcategoryId]
  )

  const filtered = useMemo(
    () =>
      inScope.filter(
        (p) =>
          matchesPrice(p.price, filters.priceRange) &&
          (!filters.onSaleOnly || isOnSale(p)) &&
          (!filters.inStockOnly || p.isInStock) &&
          p.rating >= filters.minRating
      ),
    [inScope, filters]
  )

  const sorted = useMemo(() => sortProducts(filtered, sortBy), [filtered, sortBy])
  const totalProducts = sorted.length
  const totalPages = getPageCount(totalProducts)
  const currentPage = Math.min(page, totalPages)
  const products = useMemo(() => paginate(sorted, currentPage), [sorted, currentPage])

  const rangeStart = totalProducts > 0 ? (currentPage - 1) * PRODUCTS_PER_PAGE + 1 : 0
  const rangeEnd = Math.min(currentPage * PRODUCTS_PER_PAGE, totalProducts)

  const activeFilterCount =
    (filters.priceRange !== 'all' ? 1 : 0) +
    (filters.onSaleOnly ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0)

  // Changing the sort or filters returns to page 1, as the web app does
  const changeSort = useCallback((value: ProductSortOption) => {
    setSortBy(value)
    setPage(1)
  }, [])

  const updateFilters = useCallback((patch: Partial<ProductFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }))
    setPage(1)
  }, [])

  const clearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS)
    setPage(1)
  }, [])

  return {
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
  }
}