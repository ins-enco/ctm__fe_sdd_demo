const formatter = new Intl.NumberFormat('de-DE', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatCurrency(value: number | null): string {
  if (value === null || value === undefined) return '-'
  return `${formatter.format(value)} €`
}
