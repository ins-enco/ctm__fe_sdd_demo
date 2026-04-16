# Data Model: Subscription History Page

## Entities

### SubscriptionEvent

Represents a single subscription history record returned by the API.

| Field | Type | Nullable | Description |
|-------|------|----------|-------------|
| id | number | No | Unique identifier |
| timestamp | string (ISO 8601) | No | When the event occurred, e.g., `"2026-04-13T10:30:00"` |
| clientName | string | No | Client's full name (can be 100+ chars) |
| accountNumber | string | No | Trading account identifier, e.g., `"ACC-001"` |
| strategyName | string | No | Name of the trading strategy (can be 100+ chars) |
| equityConnect | number | No | Account equity at subscription time (decimal, e.g., `8750.5`) |
| equityDisconnect | number | Yes | Account equity at unsubscription time, or `null` if still subscribed |
| actionType | `"Subscribe"` \| `"Unsubscribe"` | No | The action that occurred |
| status | StatusType | No | Current subscription status |

### StatusType (enum)

One of: `"Active"`, `"Approved"`, `"Pending"`, `"Inactive"`, `"New"`, `"Terminated"`, `"Connecting"`, `"Withdraw"`

### SubscriptionHistoryResponse

The paginated API response wrapper.

| Field | Type | Nullable | Description |
|-------|------|----------|-------------|
| items | SubscriptionEvent[] | No | Array of subscription events for current page |
| totalCount | number | No | Total number of matching records across all pages |
| page | number | Yes | Current page number (null if pagination params omitted) |
| pageSize | number | Yes | Results per page (null if pagination params omitted) |
| totalPages | number | Yes | Total number of pages (null if pagination params omitted) |

### SubscriptionHistoryParams

Query parameters sent to the API.

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| page | number | No | 1 | Page number (1-based) |
| pageSize | number | No | 10 | Results per page |
| query | string | No | `""` | Search text (matches clientName, accountNumber, strategyName) |
| statusFilter | string | No | `""` | Filter by status value |
| fromDate | string | No | `""` | ISO date-time string for range start |
| toDate | string | No | `""` | ISO date-time string for range end |
| orderBy | string | No | `""` | Column field name to sort by |
| orderDirection | string | No | `""` | `"asc"` or `"desc"` |

### SortState

Client-side state for tracking active sort.

| Field | Type | Description |
|-------|------|-------------|
| column | string \| null | Field name of the sorted column, or null for no sort |
| direction | `"asc"` \| `"desc"` \| null | Sort direction |

### FilterState

Client-side state for tracking active filters.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| query | string | `""` | Current search input value |
| statusFilter | string | `""` | Selected status or empty for all |
| fromDate | string | `""` | Date range start |
| toDate | string | `""` | Date range end |

## Relationships

- `SubscriptionHistoryPage` holds `FilterState`, `SortState`, and pagination state (page, pageSize)
- These are combined into `SubscriptionHistoryParams` and passed to the React Query hook
- The hook calls the API and returns `SubscriptionHistoryResponse`
- Each `SubscriptionEvent` in `response.items` is rendered as a table row
