// src/features/orders/types.ts

import type { CartItem } from '@/features/cart/types'
import type { Address, PaymentMethod, ShippingMethod } from '@/features/checkout/types'
import type { ID } from '@/features/products/types'
import type { ORDER_STATUS } from './constants'

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS]

export interface OrderAddress {
  fullName: string
  email: string
  phone?: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface OrderItem {
  productId: ID
  name: string
  image: string
  price: number
  quantity: number
}

export interface Order {
  id: string
  items: OrderItem[]
  shippingAddress: OrderAddress
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  tax: number
  discount: number
  couponCode?: string
  total: number
  status: OrderStatus
  createdAt: string
  updatedAt?: string
}

export interface CreateOrderInput {
  items: CartItem[]
  shippingAddress: Address
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  tax: number
  discount: number
  couponCode?: string
}