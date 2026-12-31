import { describe, expect, it } from 'vitest'
import { ORDER_STATUS } from '../constants'
import type { CreateOrderInput, Order } from '../types'
import {
  cancelOrder,
  canCancelOrder,
  createOrder,
  getOrderById,
  getOrders,
} from './orderService'

const shippingMethod = {
  id: 'standard',
  name: 'Standard Shipping',
  description: '5-7 days',
  price: 5.99,
  estimatedDays: '5-7 days',
}

const address = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  email: 'ada@example.com',
  phone: '+1 555 123 4567',
  street: '1 Main St',
  apartment: '',
  city: 'London',
  state: 'LDN',
  postalCode: '100001',
  country: 'UK',
}

const input = (overrides: Partial<CreateOrderInput> = {}): CreateOrderInput => ({
  items: [
    {
      id: 1,
      product: { id: 1, name: 'Phone', thumbnail: '/p.png', price: 100 },
      quantity: 2,
      price: 100,
      subtotal: 200,
    } as unknown as CreateOrderInput['items'][number],
  ],
  shippingAddress: address,
  shippingMethod: shippingMethod as CreateOrderInput['shippingMethod'],
  paymentMethod: 'cod',
  subtotal: 200,
  shipping: 5.99,
  tax: 16,
  discount: 0,
  ...overrides,
})

describe('createOrder', () => {
  it('creates a pending order and stores it', async () => {
    const order = await createOrder(input())
    expect(order.status).toBe(ORDER_STATUS.PENDING)
    expect(await getOrderById(order.id)).not.toBeNull()
  })

  it('computes total as subtotal + shipping + tax - discount', async () => {
    const order = await createOrder(input({ discount: 10 }))
    expect(order.total).toBe(200 + 5.99 + 16 - 10)
  })

  it('maps the checkout address to the order address shape', async () => {
    const order = await createOrder(input())
    expect(order.shippingAddress.fullName).toBe('Ada Lovelace')
    expect(order.shippingAddress.addressLine1).toBe('1 Main St')
    expect(order.shippingAddress.addressLine2).toBeUndefined()
  })

  it('snapshots the product name and price in each line', async () => {
    const order = await createOrder(input())
    expect(order.items[0]).toMatchObject({ name: 'Phone', price: 100, quantity: 2 })
  })
})

describe('getOrders', () => {
  it('returns orders newest first', async () => {
    const first = await createOrder(input())
    const second = await createOrder(input())
    const ids = (await getOrders()).map((o: Order) => o.id)
    expect(ids[0]).toBe(second.id)
    expect(ids[ids.length - 1]).toBe(first.id)
  })
})

describe('cancelOrder', () => {
  it('cancels a pending order', async () => {
    const order = await createOrder(input())
    const cancelled = await cancelOrder(order.id)
    expect(cancelled?.status).toBe(ORDER_STATUS.CANCELLED)
  })

  it('refuses to cancel a shipped order', async () => {
    const order = await createOrder(input())
    const shipped = { ...order, status: ORDER_STATUS.SHIPPED }
    expect(canCancelOrder(shipped)).toBe(false)
  })

  it('returns null for an unknown order', async () => {
    expect(await cancelOrder('does-not-exist')).toBeNull()
  })
})