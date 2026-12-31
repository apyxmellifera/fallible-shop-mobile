import { describe, expect, it } from 'vitest'
import { loginSchema, signupSchema } from './validators'

const validSignup = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  email: 'ada@example.com',
  phone: '',
  password: 'password123',
  passwordConfirmation: 'password123',
  agreeToTerms: true,
}

describe('loginSchema', () => {
  it('accepts a valid email and password', () => {
    expect(loginSchema.safeParse({ email: 'a@b.co', password: 'password123' }).success).toBe(true)
  })

  it('rejects a password shorter than the minimum', () => {
    expect(loginSchema.safeParse({ email: 'a@b.co', password: 'short' }).success).toBe(false)
  })
})

describe('signupSchema', () => {
  it('accepts a complete signup', () => {
    expect(signupSchema.safeParse(validSignup).success).toBe(true)
  })

  it('rejects mismatched passwords', () => {
    const result = signupSchema.safeParse({ ...validSignup, passwordConfirmation: 'different1' })
    expect(result.success).toBe(false)
  })

  it('requires agreeing to the terms', () => {
    expect(signupSchema.safeParse({ ...validSignup, agreeToTerms: false }).success).toBe(false)
  })

  it('rejects a first name shorter than two characters', () => {
    expect(signupSchema.safeParse({ ...validSignup, firstName: 'A' }).success).toBe(false)
  })
})