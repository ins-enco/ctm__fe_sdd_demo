import { describe, it, expect } from 'vitest'
import { generateCsv } from './exportCsv'
import type { SubscriptionEvent } from '../types'

const mockItem: SubscriptionEvent = {
  id: 1,
  timestamp: '2026-04-13T10:30:00',
  clientName: 'Jörg Müller',
  accountNumber: 'ACC-001',
  strategyName: 'Alpha Growth',
  equityConnect: 12500,
  equityDisconnect: null,
  actionType: 'Subscribe',
  status: 'Active',
}

describe('generateCsv', () => {
  it('includes header row', () => {
    const csv = generateCsv([])
    expect(csv).toBe(
      'Timestamp,Client,Acc nr,Strategy,Equity Connect,Equity Disconnect,Action,Status',
    )
  })

  it('formats a data row correctly', () => {
    const csv = generateCsv([mockItem])
    const lines = csv.split('\n')
    expect(lines).toHaveLength(2)
    expect(lines[1]).toContain('Jörg Müller')
    expect(lines[1]).toContain('ACC-001')
    expect(lines[1]).toContain('12.500,00 €')
    expect(lines[1]).toContain('-')
    expect(lines[1]).toContain('Subscribe')
  })

  it('handles null equityDisconnect as dash', () => {
    const csv = generateCsv([mockItem])
    const lines = csv.split('\n')
    const fields = lines[1]!.split(',')
    expect(fields).toContain('-')
  })

  it('escapes commas in client names', () => {
    const item = { ...mockItem, clientName: 'Last, First' }
    const csv = generateCsv([item])
    expect(csv).toContain('"Last, First"')
  })
})
