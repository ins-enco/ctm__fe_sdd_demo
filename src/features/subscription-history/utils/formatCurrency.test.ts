import { describe, it, expect } from 'vitest'
import { formatCurrency } from './formatCurrency'

describe('formatCurrency', () => {
  it('formats integer with thousands separator', () => {
    expect(formatCurrency(12500)).toBe('12.500,00 €')
  })

  it('formats large number with millions separator', () => {
    expect(formatCurrency(1000000)).toBe('1.000.000,00 €')
  })

  it('formats decimal value', () => {
    expect(formatCurrency(8750.5)).toBe('8.750,50 €')
  })

  it('formats zero', () => {
    expect(formatCurrency(0)).toBe('0,00 €')
  })

  it('returns dash for null', () => {
    expect(formatCurrency(null)).toBe('-')
  })
})
