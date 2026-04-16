import { useState, useCallback } from 'react'
import { DataTable } from '@/components/ui/DataTable/DataTable'
import type { Column } from '@/components/ui/DataTable/DataTable'
import { IconDownload } from '@/components/ui/icons/IconDownload'
import { IconClose } from '@/components/ui/icons/IconClose'
import { SearchInput } from '@/components/ui/SearchInput/SearchInput'
import { DateRangePicker } from '@/components/ui/DateRangePicker/DateRangePicker'
import { StatusDropdown } from '@/components/ui/StatusDropdown/StatusDropdown'
import { Pagination } from '@/components/ui/Pagination/Pagination'
import { useSubscriptionHistory, fetchSubscriptionHistory } from '../api/subscriptionHistoryApi'
import { formatCurrency } from '../utils/formatCurrency'
import { formatTimestamp } from '../utils/formatTimestamp'
import { generateCsv, downloadCsv } from '../utils/exportCsv'
import type { SubscriptionEvent, SortState, FilterState } from '../types'
import styles from './SubscriptionHistoryPage.module.css'

export function SubscriptionHistoryPage() {
  const [filters, setFilters] = useState<FilterState>({
    query: '',
    statusFilter: '',
    fromDate: '',
    toDate: '',
  })
  const [sort, setSort] = useState<SortState>({ column: null, direction: null })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [isExporting, setIsExporting] = useState(false)

  const { data, isLoading, isError, refetch } = useSubscriptionHistory({
    page,
    pageSize,
    query: filters.query || undefined,
    statusFilter: filters.statusFilter || undefined,
    fromDate: filters.fromDate || undefined,
    toDate: filters.toDate || undefined,
    orderBy: sort.column ?? undefined,
    orderDirection: sort.direction ?? undefined,
  })

  const handleSort = useCallback((columnKey: string) => {
    setSort((prev) => {
      if (prev.column !== columnKey) return { column: columnKey, direction: 'asc' }
      if (prev.direction === 'asc') return { column: columnKey, direction: 'desc' }
      return { column: null, direction: null }
    })
  }, [])

  const handleSearch = useCallback((query: string) => {
    setFilters((prev) => ({ ...prev, query }))
    setPage(1)
  }, [])

  const handleStatusChange = useCallback((statusFilter: string) => {
    setFilters((prev) => ({ ...prev, statusFilter }))
    setPage(1)
  }, [])

  const handleFromDateChange = useCallback((fromDate: string) => {
    setFilters((prev) => ({ ...prev, fromDate }))
    setPage(1)
  }, [])

  const handleToDateChange = useCallback((toDate: string) => {
    setFilters((prev) => ({ ...prev, toDate }))
    setPage(1)
  }, [])

  const handleClear = useCallback(() => {
    setFilters({ query: '', statusFilter: '', fromDate: '', toDate: '' })
    setSort({ column: null, direction: null })
    setPage(1)
  }, [])

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage)
  }, [])

  const handlePageSizeChange = useCallback((newSize: number) => {
    setPageSize(newSize)
    setPage(1)
  }, [])

  const handleExport = useCallback(async () => {
    setIsExporting(true)
    try {
      const allData = await fetchSubscriptionHistory({
        query: filters.query || undefined,
        statusFilter: filters.statusFilter || undefined,
        fromDate: filters.fromDate || undefined,
        toDate: filters.toDate || undefined,
        orderBy: sort.column ?? undefined,
        orderDirection: sort.direction ?? undefined,
      })
      const csv = generateCsv(allData.items)
      downloadCsv(csv, 'subscription-history-export.csv')
    } finally {
      setIsExporting(false)
    }
  }, [filters, sort])

  const hasActiveFilters =
    filters.query !== '' ||
    filters.statusFilter !== '' ||
    filters.fromDate !== '' ||
    filters.toDate !== ''

  const columns: Column<SubscriptionEvent>[] = [
    {
      key: 'timestamp',
      header: 'Timestamp',
      width: 130,
      render: (row) => {
        const ts = formatTimestamp(row.timestamp)
        return (
          <span>
            <span className={styles.timestampDate}>{ts.date} </span>
            <span className={styles.timestampTime}>{ts.time}</span>
          </span>
        )
      },
    },
    {
      key: 'clientName',
      header: 'Client',
      width: 140,
      truncate: true,
      render: (row) => row.clientName,
    },
    {
      key: 'accountNumber',
      header: 'Acc nr',
      width: 60,
      render: (row) => row.accountNumber,
    },
    {
      key: 'strategyName',
      header: 'Strategy',
      width: 240,
      truncate: true,
      render: (row) => row.strategyName,
    },
    {
      key: 'equityConnect',
      header: 'Equity connect',
      width: 150,
      render: (row) => formatCurrency(row.equityConnect),
    },
    {
      key: 'equityDisconnect',
      header: 'Equity Disconnect',
      width: 150,
      render: (row) => formatCurrency(row.equityDisconnect),
    },
    {
      key: 'actionType',
      header: 'Action',
      width: 120,
      render: (row) => row.actionType,
    },
  ]

  const totalPages = data?.totalPages ?? Math.ceil((data?.totalCount ?? 0) / pageSize)

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.headerBg}>
        <div className={styles.headerGradient} />
        <h1 className={styles.pageTitle}>Subscription History</h1>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span className={styles.clientListLabel}>Client list</span>
          <button
            type="button"
            className={styles.exportButton}
            onClick={handleExport}
            disabled={isExporting || isLoading}
          >
            <IconDownload size={14} />
            <span className={styles.exportText}>Export</span>
          </button>
        </div>

        <div className={styles.filterBar}>
          <SearchInput onSearch={handleSearch} value={filters.query} />
          <div className={styles.filterRight}>
            <DateRangePicker
              fromDate={filters.fromDate}
              toDate={filters.toDate}
              onFromDateChange={handleFromDateChange}
              onToDateChange={handleToDateChange}
            />
            <StatusDropdown
              value={filters.statusFilter}
              onChange={handleStatusChange}
            />
            {hasActiveFilters && (
              <button type="button" className={styles.clearButton} onClick={handleClear}>
                <IconClose size={12} />
                Clear
              </button>
            )}
          </div>
        </div>

        <div className={styles.tableSection}>
          {isLoading && <div className={styles.loading}>Loading...</div>}
          {isError && (
            <div className={styles.error}>
              <p>Failed to load subscription history.</p>
              <button type="button" className={styles.retryButton} onClick={() => refetch()}>
                Retry
              </button>
            </div>
          )}
          {!isLoading && !isError && data && data.items.length === 0 && (
            <div className={styles.empty}>No results found</div>
          )}
          {!isLoading && !isError && data && data.items.length > 0 && (
            <DataTable
              columns={columns}
              data={data.items}
              sortState={sort}
              onSort={handleSort}
            />
          )}
        </div>

        {!isLoading && !isError && data && totalPages > 0 && (
          <div className={styles.paginationBar}>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              pageSize={pageSize}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        )}
      </div>
    </div>
  )
}
