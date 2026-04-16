import { IconCalendar } from '@/components/ui/icons/IconCalendar'
import styles from './DateRangePicker.module.css'

interface DateRangePickerProps {
  fromDate: string
  toDate: string
  onFromDateChange: (date: string) => void
  onToDateChange: (date: string) => void
}

function formatDisplay(isoDate: string): string {
  if (!isoDate) return 'DD/MM/YYYY'
  const d = new Date(isoDate)
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${dd}/${mm}/${yyyy}`
}

export function DateRangePicker({
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
}: DateRangePickerProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.dateButton}>
        <IconCalendar size={14} color="var(--color-text-80)" />
        <span className={styles.dateText}>{formatDisplay(fromDate)}</span>
        <input
          type="date"
          className={styles.dateInput}
          value={fromDate}
          max={toDate || undefined}
          onChange={(e) => onFromDateChange(e.target.value)}
          aria-label="Start date"
        />
      </div>
      <div className={styles.separator} />
      <div className={styles.dateButton}>
        <IconCalendar size={14} color="var(--color-text-80)" />
        <span className={styles.dateText}>{formatDisplay(toDate)}</span>
        <input
          type="date"
          className={styles.dateInput}
          value={toDate}
          min={fromDate || undefined}
          onChange={(e) => onToDateChange(e.target.value)}
          aria-label="End date"
        />
      </div>
    </div>
  )
}
