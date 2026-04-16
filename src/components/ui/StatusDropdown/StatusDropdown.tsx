import { CaretDownIcon } from '@/components/ui/icons/CaretDownIcon'
import { STATUS_VALUES } from '@/features/subscription-history/types'
import styles from './StatusDropdown.module.css'

interface StatusDropdownProps {
  value: string
  onChange: (status: string) => void
}

export function StatusDropdown({ value, onChange }: StatusDropdownProps) {
  return (
    <div className={styles.wrapper}>
      <select
        className={styles.select}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Filter by status"
      >
        <option value="">Status</option>
        {STATUS_VALUES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      <span className={styles.icon}>
        <CaretDownIcon />
      </span>
    </div>
  )
}
