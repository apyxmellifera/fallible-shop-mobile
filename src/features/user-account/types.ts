// src/features/user-account/types.ts

export interface Address {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
  isDefault: boolean
}

export interface UserPreferences {
  emailNotifications: boolean
  smsNotifications: boolean
}

export interface Profile {
  firstName: string
  lastName: string
  email: string
  phone: string
}