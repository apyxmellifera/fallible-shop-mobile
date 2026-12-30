// src/features/user-account/utils/validators.ts

import { z } from 'zod'
import { USER_ACCOUNT_VALIDATION_MESSAGES as M, USER_ACCOUNT_VALIDATION_RULES as R } from '../constants'

export const profileSchema = z.object({
  firstName: z.string().min(R.MIN_NAME_LENGTH, M.FIRST_NAME_REQUIRED),
  lastName: z.string().min(R.MIN_NAME_LENGTH, M.LAST_NAME_REQUIRED),
  email: z.string().email(M.INVALID_EMAIL),
  phone: z.string().optional(),
})

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, M.CURRENT_PASSWORD_REQUIRED),
    newPassword: z
      .string()
      .min(R.MIN_PASSWORD_LENGTH, M.PASSWORD_TOO_SHORT)
      .max(R.MAX_PASSWORD_LENGTH, M.PASSWORD_TOO_LONG),
    confirmPassword: z.string().min(1, M.CONFIRM_REQUIRED),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: M.PASSWORD_MISMATCH,
    path: ['confirmPassword'],
  })

export const addressSchema = z.object({
  firstName: z.string().min(R.MIN_NAME_LENGTH, M.FIRST_NAME_REQUIRED),
  lastName: z.string().min(R.MIN_NAME_LENGTH, M.LAST_NAME_REQUIRED),
  email: z.string().email(M.INVALID_EMAIL),
  phone: z.string().min(R.MIN_PHONE_LENGTH, M.PHONE_INVALID),
  addressLine1: z.string().min(R.MIN_STREET_LENGTH, M.ADDRESS_REQUIRED),
  addressLine2: z.string().optional(),
  city: z.string().min(R.MIN_CITY_LENGTH, M.CITY_REQUIRED),
  state: z.string().min(R.MIN_STATE_LENGTH, M.STATE_REQUIRED),
  postalCode: z.string().min(R.MIN_POSTAL_CODE_LENGTH, M.POSTAL_CODE_REQUIRED),
  country: z.string().min(R.MIN_COUNTRY_LENGTH, M.COUNTRY_REQUIRED),
})

export type ProfileFormData = z.infer<typeof profileSchema>
export type PasswordFormData = z.infer<typeof passwordSchema>
export type AddressFormData = z.infer<typeof addressSchema>