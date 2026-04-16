export type StatusType =
  | 'Active'
  | 'Approved'
  | 'Pending'
  | 'Inactive'
  | 'New'
  | 'Terminated'
  | 'Connecting'
  | 'Withdraw'

export const STATUS_VALUES: StatusType[] = [
  'Active',
  'Approved',
  'Pending',
  'Inactive',
  'New',
  'Terminated',
  'Connecting',
  'Withdraw',
]

export type ActionType = 'Subscribe' | 'Unsubscribe'

export interface SubscriptionEvent {
  id: number
  timestamp: string
  clientName: string
  accountNumber: string
  strategyName: string
  equityConnect: number
  equityDisconnect: number | null
  actionType: ActionType
  status: StatusType
}

export interface SubscriptionHistoryResponse {
  items: SubscriptionEvent[]
  totalCount: number
  page: number | null
  pageSize: number | null
  totalPages: number | null
}

export interface SubscriptionHistoryParams {
  page?: number | undefined
  pageSize?: number | undefined
  query?: string | undefined
  statusFilter?: string | undefined
  fromDate?: string | undefined
  toDate?: string | undefined
  orderBy?: string | undefined
  orderDirection?: string | undefined
}

export interface SortState {
  column: string | null
  direction: 'asc' | 'desc' | null
}

export interface FilterState {
  query: string
  statusFilter: string
  fromDate: string
  toDate: string
}
