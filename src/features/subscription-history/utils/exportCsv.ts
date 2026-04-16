import type { SubscriptionEvent } from '../types'
import { formatCurrency } from './formatCurrency'

const HEADERS = [
  'Timestamp',
  'Client',
  'Acc nr',
  'Strategy',
  'Equity Connect',
  'Equity Disconnect',
  'Action',
  'Status',
]

function escapeCsv(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}

export function generateCsv(items: SubscriptionEvent[]): string {
  const rows = items.map((item) =>
    [
      item.timestamp,
      escapeCsv(item.clientName),
      item.accountNumber,
      escapeCsv(item.strategyName),
      formatCurrency(item.equityConnect),
      formatCurrency(item.equityDisconnect),
      item.actionType,
      item.status,
    ].join(','),
  )
  return [HEADERS.join(','), ...rows].join('\n')
}

export function downloadCsv(csv: string, filename: string): void {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
