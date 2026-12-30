// src/features/checkout/types.ts

export type CheckoutStep = 'shipping' | 'payment' | 'review'

import type { PAYMENT_METHODS } from './constants'

export type PaymentMethod = (typeof PAYMENT_METHODS)[keyof typeof PAYMENT_METHODS]

export interface Address {
  firstName: string
  lastName: string
  email: string
  phone: string
  street: string
  apartment?: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface ShippingMethod {
  id: string
  name: string
  description: string
  price: number
  estimatedDays: string
}

export interface CardDetails {
  cardNumber: string
  cardName: string
  expiryDate: string
  cvv: string
}

