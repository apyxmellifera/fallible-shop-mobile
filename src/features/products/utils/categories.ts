// src/features/products/utils/categories.ts

import { mockProducts } from '../mockData'
import type { ID } from '../types'

export type MenuSubcategory = { id: ID; name: string; slug: string }
export type MenuCategory = { id: ID; name: string; slug: string; subcategories: MenuSubcategory[] }

// Built from the products, so the menu and the category page always match the data
export const getCategoryTree = (): MenuCategory[] => {
  const tree = new Map<ID, MenuCategory>()

  for (const product of mockProducts) {
    const { category, subcategory } = product
    let node = tree.get(category.id)
    if (!node) {
      node = { id: category.id, name: category.name, slug: category.slug, subcategories: [] }
      tree.set(category.id, node)
    }
    if (subcategory && !node.subcategories.some((s) => s.id === subcategory.id)) {
      node.subcategories.push({ id: subcategory.id, name: subcategory.name, slug: subcategory.slug })
    }
  }

  return Array.from(tree.values())
}

export const menuCategories = getCategoryTree()

// Route params are strings, so compare as strings
export const findCategory = (id?: string | number): MenuCategory | undefined =>
  id === undefined ? undefined : menuCategories.find((c) => String(c.id) === String(id))

export const findSubcategory = (
  category: MenuCategory,
  id?: string | number
): MenuSubcategory | undefined =>
  id === undefined ? undefined : category.subcategories.find((s) => String(s.id) === String(id))