// src/features/checkout/constants.ts

import type { PaymentMethod, ShippingMethod } from './types'

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: 'standard',
    name: 'Standard Shipping',
    description: 'Delivery in 5-7 business days',
    price: 5.99,
    estimatedDays: '5-7 days',
  },
  {
    id: 'express',
    name: 'Express Shipping',
    description: 'Delivery in 2-3 business days',
    price: 12.99,
    estimatedDays: '2-3 days',
  },
  {
    id: 'overnight',
    name: 'Overnight Shipping',
    description: 'Next business day delivery',
    price: 24.99,
    estimatedDays: '1 day',
  },
  {
    id: 'free',
    name: 'Free Standard Shipping',
    description: 'Free delivery in 7-10 business days (orders over $50)',
    price: 0,
    estimatedDays: '7-10 days',
  },
]

export const PAYMENT_METHODS = {
  CARD: 'card',
  PAYPAL: 'paypal',
  COD: 'cod',
} as const

export const CHECKOUT_STORAGE_KEY = 'checkout-state'

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  [PAYMENT_METHODS.CARD]: 'Credit / Debit Card',
  [PAYMENT_METHODS.PAYPAL]: 'PayPal',
  [PAYMENT_METHODS.COD]: 'Cash on Delivery',
}

export const getPaymentMethodLabel = (method: PaymentMethod): string => PAYMENT_LABELS[method]