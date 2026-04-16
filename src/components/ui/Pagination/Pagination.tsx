import { IconChevronLeft } from '@/components/ui/icons/IconChevronLeft'
import { IconChevronRight } from '@/components/ui/icons/IconChevronRight'
import styles from './Pagination.module.css'

interface PaginationProps {
  currentPage: number
  totalPages: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

function getPageNumbers(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const pages: (number | '...')[] = [1]

  if (current > 3) pages.push('...')

  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)

  for (let i = start; i <= end; i++) pages.push(i)

  if (current < total - 2) pages.push('...')

  pages.push(total)
  return pages
}

export function Pagination({
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const pageNumbers = getPageNumbers(currentPage, totalPages)

  return (
    <nav className={styles.wrapper} aria-label="Pagination">
      <div className={styles.pageSizeGroup}>
        <select
          className={styles.pageSizeSelect}
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          aria-label="Results per page"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
        <span className={styles.pageSizeLabel}>results per page</span>
      </div>

      <div className={styles.pages}>
        <button
          type="button"
          className={styles.pageButton}
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
        >
          <IconChevronLeft size={18} />
        </button>

        {pageNumbers.map((num, idx) =>
          num === '...' ? (
            <span key={`ellipsis-${idx}`} className={styles.ellipsis}>
              ...
            </span>
          ) : (
            <button
              key={num}
              type="button"
              className={`${styles.pageButton}${num === currentPage ? ` ${styles.active}` : ''}`}
              onClick={() => onPageChange(num)}
              aria-current={num === currentPage ? 'page' : undefined}
            >
              {num}
            </button>
          ),
        )}

        <button
          type="button"
          className={styles.pageButton}
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
        >
          <IconChevronRight size={18} />
        </button>
      </div>
    </nav>
  )
}
