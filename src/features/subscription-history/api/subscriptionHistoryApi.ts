import { useQuery } from '@tanstack/react-query'
import type {
  SubscriptionHistoryParams,
  SubscriptionHistoryResponse,
} from '../types'

const API_BASE = 'http://10.27.101.141:5115'

export async function fetchSubscriptionHistory(
  params: SubscriptionHistoryParams,
): Promise<SubscriptionHistoryResponse> {
  const url = new URL('/api/subscription-history', API_BASE)

  if (params.page) url.searchParams.set('page', String(params.page))
  if (params.pageSize) url.searchParams.set('pageSize', String(params.pageSize))
  if (params.query) url.searchParams.set('query', params.query)
  if (params.statusFilter) url.searchParams.set('statusFilter', params.statusFilter)
  if (params.fromDate) url.searchParams.set('fromDate', params.fromDate)
  if (params.toDate) url.searchParams.set('toDate', params.toDate)
  if (params.orderBy) url.searchParams.set('orderBy', params.orderBy)
  if (params.orderDirection) url.searchParams.set('orderDirection', params.orderDirection)

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json() as Promise<SubscriptionHistoryResponse>
}

export function useSubscriptionHistory(params: SubscriptionHistoryParams) {
  return useQuery({
    queryKey: ['subscription-history', params],
    queryFn: () => fetchSubscriptionHistory(params),
  })
}
