import type { ReactNode } from 'react'
import { IconSort } from '@/components/ui/icons/IconSort'
import type { SortState } from '@/features/subscription-history/types'
import styles from './DataTable.module.css'

export interface Column<T> {
  key: string
  header: string
  width?: number
  render: (row: T) => ReactNode
  truncate?: boolean
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  sortState?: SortState
  onSort?: (columnKey: string) => void
}

export function DataTable<T>({ columns, data, sortState, onSort }: DataTableProps<T>) {
  return (
    <table className={styles.table}>
      <thead>
        <tr className={styles.headerRow}>
          {columns.map((col) => (
            <th
              key={col.key}
              className={styles.headerCell}
              style={col.width ? { width: col.width } : undefined}
              aria-sort={
                sortState?.column === col.key
                  ? sortState.direction === 'asc'
                    ? 'ascending'
                    : 'descending'
                  : undefined
              }
            >
              {onSort ? (
                <button
                  type="button"
                  className={styles.sortButton}
                  onClick={() => onSort(col.key)}
                >
                  {col.header}
                  <IconSort
                    direction={sortState?.column === col.key ? sortState.direction : null}
                  />
                </button>
              ) : (
                col.header
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className={styles.bodyRow}>
            {columns.map((col) => (
              <td
                key={col.key}
                className={`${styles.bodyCell}${col.truncate ? ` ${styles.truncate}` : ''}`}
                style={col.width ? { maxWidth: col.width } : undefined}
              >
                {col.render(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
