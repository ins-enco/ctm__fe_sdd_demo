import { describe, it, expect } from 'vitest'
import { formatTimestamp } from './formatTimestamp'

describe('formatTimestamp', () => {
  it('parses ISO string into date and time parts', () => {
    const result = formatTimestamp('2026-04-13T10:30:00')
    expect(result.date).toBe('13.4.2026')
    expect(result.time).toBe('10:30:00')
  })

  it('handles single-digit day and month without padding', () => {
    const result = formatTimestamp('2021-01-22T21:56:34')
    expect(result.date).toBe('22.1.2021')
    expect(result.time).toBe('21:56:34')
  })

  it('pads hours/minutes/seconds to two digits', () => {
    const result = formatTimestamp('2026-01-01T09:05:03')
    expect(result.time).toBe('09:05:03')
  })
})
