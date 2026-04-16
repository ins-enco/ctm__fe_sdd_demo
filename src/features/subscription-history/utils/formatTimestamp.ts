export interface FormattedTimestamp {
  date: string
  time: string
}

export function formatTimestamp(iso: string): FormattedTimestamp {
  const d = new Date(iso)
  const date = `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`
  const time = [
    String(d.getHours()).padStart(2, '0'),
    String(d.getMinutes()).padStart(2, '0'),
    String(d.getSeconds()).padStart(2, '0'),
  ].join(':')
  return { date, time }
}
