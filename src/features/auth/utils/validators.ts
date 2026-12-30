// src/features/auth/utils/validators.ts

import { z } from 'zod'
import { AUTH_MESSAGES, AUTH_RULES } from '../constants'

const password = z
  .string()
  .min(AUTH_RULES.MIN_PASSWORD_LENGTH, AUTH_MESSAGES.PASSWORD_TOO_SHORT)
  .max(AUTH_RULES.MAX_PASSWORD_LENGTH, AUTH_MESSAGES.PASSWORD_TOO_LONG)

export const loginSchema = z.object({
  email: z.email(AUTH_MESSAGES.INVALID_EMAIL),
  password,
})

export const signupSchema = z
  .object({
    firstName: z.string().min(AUTH_RULES.MIN_NAME_LENGTH, AUTH_MESSAGES.FIRST_NAME_REQUIRED),
    lastName: z.string().min(AUTH_RULES.MIN_NAME_LENGTH, AUTH_MESSAGES.LAST_NAME_REQUIRED),
    email: z.email(AUTH_MESSAGES.INVALID_EMAIL),
    phone: z.string().optional(),
    password,
    passwordConfirmation: z.string().min(1, AUTH_MESSAGES.CONFIRM_PASSWORD_REQUIRED),
    agreeToTerms: z.boolean().refine((value) => value === true, {
      message: AUTH_MESSAGES.AGREE_TERMS,
    }),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: AUTH_MESSAGES.PASSWORD_MISMATCH,
    path: ['passwordConfirmation'],
  })

export const forgotPasswordSchema = z.object({
  email: z.email(AUTH_MESSAGES.INVALID_EMAIL),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>