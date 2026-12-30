// src/features/user-account/constants.ts

export const USER_ACCOUNT_STORAGE_KEYS = {
  PROFILE: 'userProfile',
  ADDRESSES: 'userAddresses',
  PREFERENCES: 'userPreferences',
} as const

export const DEFAULT_PREFERENCES = {
  theme: 'system',
  emailNotifications: true,
  smsNotifications: false,
} as const

export const DEFAULT_PROFILE = {
  firstName: 'Guest',
  lastName: '',
  email: '',
  phone: '',
} as const

export const USER_ACCOUNT_VALIDATION_RULES = {
  MIN_NAME_LENGTH: 2,
  MIN_PHONE_LENGTH: 10,
  MIN_STREET_LENGTH: 5,
  MIN_CITY_LENGTH: 2,
  MIN_STATE_LENGTH: 2,
  MIN_POSTAL_CODE_LENGTH: 3,
  MIN_COUNTRY_LENGTH: 2,
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 128,
} as const

export const USER_ACCOUNT_VALIDATION_MESSAGES = {
  FIRST_NAME_REQUIRED: 'First name must be at least 2 characters',
  LAST_NAME_REQUIRED: 'Last name must be at least 2 characters',
  INVALID_EMAIL: 'Please enter a valid email address',
  PHONE_INVALID: 'Please enter a valid phone number',
  ADDRESS_REQUIRED: 'Street address is required',
  CITY_REQUIRED: 'City is required',
  STATE_REQUIRED: 'State/Province is required',
  POSTAL_CODE_REQUIRED: 'Postal code is required',
  COUNTRY_REQUIRED: 'Country is required',
  CURRENT_PASSWORD_REQUIRED: 'Current password required',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  PASSWORD_TOO_LONG: 'Password must not exceed 128 characters',
  PASSWORD_MISMATCH: "Passwords don't match",
  CONFIRM_REQUIRED: 'Please confirm your password',
} as const

export const USER_ACCOUNT_MESSAGES = {
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  ADDRESS_ADDED: 'Address added successfully',
  ADDRESS_UPDATED: 'Address updated successfully',
  ADDRESS_DELETED: 'Address deleted successfully',
  ADDRESS_SET_DEFAULT: 'Default address updated',
  PREFERENCES_UPDATED: 'Preferences updated successfully',
} as const