import { describe, expect, it } from 'vitest'
import { addressSchema, cardSchema } from './schemas'

const validAddress = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  email: 'ada@example.com',
  phone: '+1 555 123 4567',
  street: '1 Main St',
  city: 'London',
  state: 'LDN',
  postalCode: '100001',
  country: 'UK',
}

const validCard = {
  cardNumber: '4111111111111111',
  cardName: 'Ada Lovelace',
  expiryDate: '12/30',
  cvv: '123',
}

describe('addressSchema', () => {
  it('accepts a complete address', () => {
    expect(addressSchema.safeParse(validAddress).success).toBe(true)
  })

  it('rejects an invalid email', () => {
    expect(addressSchema.safeParse({ ...validAddress, email: 'nope' }).success).toBe(false)
  })

  it('rejects a phone number with letters', () => {
    expect(addressSchema.safeParse({ ...validAddress, phone: 'call-me' }).success).toBe(false)
  })

  it('treats the apartment line as optional', () => {
    expect(addressSchema.safeParse(validAddress).success).toBe(true)
  })
})

describe('cardSchema', () => {
  it('accepts valid card details', () => {
    expect(cardSchema.safeParse(validCard).success).toBe(true)
  })

  it('rejects a card number shorter than 13 digits', () => {
    expect(cardSchema.safeParse({ ...validCard, cardNumber: '123456789012' }).success).toBe(false)
  })

  it('rejects a card number with non-digits', () => {
    expect(cardSchema.safeParse({ ...validCard, cardNumber: '4111-1111-1111-1111' }).success).toBe(false)
  })

  it('rejects an expiry not in MM/YY format', () => {
    expect(cardSchema.safeParse({ ...validCard, expiryDate: '2030-12' }).success).toBe(false)
  })

  it('rejects a CVV that is not 3 or 4 digits', () => {
    expect(cardSchema.safeParse({ ...validCard, cvv: '12' }).success).toBe(false)
    expect(cardSchema.safeParse({ ...validCard, cvv: '12345' }).success).toBe(false)
  })
})