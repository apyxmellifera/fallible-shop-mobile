// src/routes/constants.ts

import type { Href } from 'expo-router'

export const ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  CART: '/cart',
  ACCOUNT: '/account',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  CHECKOUT: '/checkout',
  ORDERS: '/orders',
  WISHLIST: '/wishlist',
  ORDER_CONFIRMATION: '/order-confirmation/[orderId]',
  CATEGORY: '/category',
  PRODUCT_DETAILS: '/products/[id]',
} as const

export const productRoute = (id: string | number): Href => ({
  pathname: ROUTES.PRODUCT_DETAILS,
  params: { id: String(id) },
})

export const categoryRoute = (categoryId: string | number, subcategoryId?: string | number): Href => ({
  pathname: ROUTES.CATEGORY,
  params:
    subcategoryId === undefined
      ? { category: String(categoryId) }
      : { category: String(categoryId), subcategory: String(subcategoryId) },
})

export const orderRoute = (orderId: string): Href => ({
  pathname: ROUTES.ORDER_CONFIRMATION,
  params: { orderId },
})