// src/utils/format.ts

import { CURRENCY_SYMBOL } from './constants'

// Same output as Intl.NumberFormat for USD ("$1,199.00", "-$5.00")
export const formatCurrency = (amount: number): string => {
  const sign = amount < 0 ? '-' : ''
  const [whole, cents] = Math.abs(amount).toFixed(2).split('.')
  return `${sign}${CURRENCY_SYMBOL}${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}.${cents}`
}

export const formatDate = (date: string | Date): string =>
  new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })