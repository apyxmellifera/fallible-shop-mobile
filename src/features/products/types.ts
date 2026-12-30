// src/features/products/types.ts

export type ID = number | string

export interface Image {
  id: ID
  url: string
  alt?: string
  thumbnail?: string
}

export interface ProductSpecification {
  label: string
  value: string
}

export interface Category {
  id: ID
  name: string
  slug: string
}

export interface Subcategory {
  id: ID
  name: string
  slug: string
  categoryId: ID
}

export interface Product {
  id: ID
  name: string
  slug: string
  description: string
  shortDescription?: string
  price: number
  compareAtPrice?: number
  currency: string
  sku: string
  stock: number
  isInStock: boolean
  images: Image[]
  thumbnail: string
  category: Category
  subcategory?: Subcategory
  brand?: string
  tags: string[]
  rating: number
  reviewCount: number
  isFeatured: boolean
  isTrending: boolean
  specifications: ProductSpecification[]
  createdAt: string
  updatedAt: string
}