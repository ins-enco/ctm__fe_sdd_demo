# API Contract: Subscription History

## GET /api/subscription-history

**Base URL**: `http://10.27.101.141:5115`

### Request

**Method**: GET  
**Content-Type**: N/A (query params only)  
**Authentication**: Required (assumed — admin page)

#### Query Parameters

| Parameter | Type | Required | Example | Description |
|-----------|------|----------|---------|-------------|
| `page` | integer | No | `1` | Page number (1-based). Omitting returns all records. |
| `pageSize` | integer | No | `10` | Results per page. Omitting returns all records. |
| `query` | string | No | `"Mueller"` | Free-text search across clientName, accountNumber, strategyName |
| `statusFilter` | string | No | `"Active"` | Filter by status value. One of: Active, Approved, Pending, Inactive, New, Terminated, Connecting, Withdraw |
| `fromDate` | string (date-time) | No | `"2026-01-01T00:00:00"` | Include events on or after this timestamp |
| `toDate` | string (date-time) | No | `"2026-04-16T23:59:59"` | Include events on or before this timestamp |
| `orderBy` | string | No | `"timestamp"` | Column to sort by. Expected values: timestamp, clientName, accountNumber, strategyName, equityConnect, equityDisconnect, actionType |
| `orderDirection` | string | No | `"desc"` | Sort direction: `"asc"` or `"desc"` |

#### Example Request

```
GET /api/subscription-history?page=1&pageSize=10&query=Mueller&statusFilter=Active&orderBy=timestamp&orderDirection=desc
```

### Response

**Status**: 200 OK  
**Content-Type**: application/json; charset=utf-8

#### Response Body

```json
{
  "items": [
    {
      "id": 1,
      "timestamp": "2026-04-13T10:30:00",
      "clientName": "Jörg Müller",
      "accountNumber": "ACC-001",
      "strategyName": "Alpha Growth",
      "equityConnect": 12500,
      "equityDisconnect": null,
      "actionType": "Subscribe",
      "status": "Active"
    }
  ],
  "totalCount": 100,
  "page": 1,
  "pageSize": 10,
  "totalPages": 10
}
```

#### Field Types

| Field | Type | Notes |
|-------|------|-------|
| `items[].id` | number | Unique identifier |
| `items[].timestamp` | string | ISO 8601 without timezone, e.g., `"2026-04-13T10:30:00"` |
| `items[].clientName` | string | Can be 100+ characters |
| `items[].accountNumber` | string | Format: `"ACC-NNN"` |
| `items[].strategyName` | string | Can be 100+ characters |
| `items[].equityConnect` | number | Decimal, e.g., `8750.5` |
| `items[].equityDisconnect` | number \| null | Null when still subscribed |
| `items[].actionType` | string | `"Subscribe"` or `"Unsubscribe"` |
| `items[].status` | string | One of 8 status values (see above) |
| `totalCount` | number | Total matching records |
| `page` | number \| null | Null when pagination params omitted |
| `pageSize` | number \| null | Null when pagination params omitted |
| `totalPages` | number \| null | Null when pagination params omitted |

### Error Responses

| Status | When |
|--------|------|
| 401 | Unauthorized — user not authenticated |
| 500 | Internal server error |

### Notes

- When `page` and `pageSize` are omitted, the API returns ALL records (used for CSV export)
- The `status` field is independent of `actionType` — a "Subscribe" action can have status "Inactive"
- Unicode characters are supported in clientName (e.g., `"李伟"`, `"आरव पटेल"`, `"Élena Petrov"`)
