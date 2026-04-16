import styles from './StatCard.module.css'

interface StatCardProps {
  label: string
  value: string
  unit?: string | undefined
  iconUrl?: string | undefined
  variant?: 'large' | 'small'
}

export function StatCard({
  label,
  value,
  unit,
  iconUrl,
  variant = 'small',
}: StatCardProps) {
  if (variant === 'large') {
    return (
      <div className={`${styles.card} ${styles.large}`}>
        <span className={styles.label}>{label}</span>
        <div className={styles.valueRow}>
          <span className={styles.value}>{value}</span>
          {unit && <span className={styles.unit}>{unit}</span>}
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.card} ${styles.small}`}>
      {iconUrl && (
        <div className={styles.iconArea}>
          <img src={iconUrl} alt="" width={28} height={28} />
        </div>
      )}
      <div className={styles.smallContent}>
        <span className={styles.label}>{label}</span>
        <div className={styles.valueRow}>
          <span className={styles.value}>{value}</span>
          {unit && <span className={styles.unit}>{unit}</span>}
        </div>
      </div>
    </div>
  )
}
