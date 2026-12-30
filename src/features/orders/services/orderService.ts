// src/features/orders/orderService.ts

import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Address } from '@/features/checkout/types'
import type { CartItem } from '@/features/cart/types'
import { ORDER_STATUS, ORDERS_STORAGE_KEY } from '../constants'
import type { CreateOrderInput, Order, OrderAddress, OrderItem, OrderStatus } from '../types'

const CANCELLABLE_STATUSES: readonly OrderStatus[] = [
  ORDER_STATUS.PENDING,
  ORDER_STATUS.PROCESSING,
]

const readOrders = async (): Promise<Order[]> => {
  const raw = await AsyncStorage.getItem(ORDERS_STORAGE_KEY)
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Order[]) : []
  } catch {
    return []
  }
}

const writeOrders = (orders: Order[]) =>
  AsyncStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))

// The checkout form uses firstName, lastName and street; the order stores the web's shape
const toOrderAddress = (a: Address): OrderAddress => ({
  fullName: `${a.firstName} ${a.lastName}`.trim(),
  email: a.email,
  phone: a.phone,
  addressLine1: a.street,
  addressLine2: a.apartment || undefined,
  city: a.city,
  state: a.state,
  postalCode: a.postalCode,
  country: a.country,
})

const toOrderItem = (item: CartItem): OrderItem => ({
  productId: item.product.id,
  name: item.product.name,
  image: item.product.thumbnail,
  price: item.product.price,
  quantity: item.quantity,
})

export const canCancelOrder = (order: Order): boolean =>
  CANCELLABLE_STATUSES.includes(order.status)

// Replace the body with the API call when Laravel is connected
export const createOrder = async (input: CreateOrderInput): Promise<Order> => {
  const order: Order = {
    id: String(Date.now()),
    items: input.items.map(toOrderItem),
    shippingAddress: toOrderAddress(input.shippingAddress),
    shippingMethod: input.shippingMethod,
    paymentMethod: input.paymentMethod,
    subtotal: input.subtotal,
    shipping: input.shipping,
    tax: input.tax,
    discount: input.discount,
    couponCode: input.couponCode,
    total: input.subtotal + input.shipping + input.tax - input.discount,
    status: ORDER_STATUS.PENDING,
    createdAt: new Date().toISOString(),
  }

  await writeOrders([...(await readOrders()), order])
  return order
}

// Newest first
export const getOrders = async (): Promise<Order[]> => [...(await readOrders())].reverse()

export const getOrderById = async (id: string): Promise<Order | null> =>
  (await readOrders()).find((o) => o.id === id) ?? null

export const cancelOrder = async (id: string): Promise<Order | null> => {
  const orders = await readOrders()
  const target = orders.find((o) => o.id === id)
  if (!target || !canCancelOrder(target)) return null

  const updated: Order = {
    ...target,
    status: ORDER_STATUS.CANCELLED,
    updatedAt: new Date().toISOString(),
  }
  await writeOrders(orders.map((o) => (o.id === id ? updated : o)))
  return updated
}