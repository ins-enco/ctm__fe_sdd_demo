# Implementation Plan: Subscription History Page

**Branch**: `003-subscription-history` | **Date**: 2026-04-16 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/003-subscription-history/spec.md`

## Summary

Build the Subscription History admin page: a filterable, sortable, paginated data table that fetches records from `GET /api/subscription-history`. The page includes a search input, date range picker, status dropdown filter, column sorting, pagination controls, and CSV export. All data is displayed in a dark-themed card matching the Figma design, with European currency formatting and timestamp split-colouring.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode)  
**Primary Dependencies**: React 19, Redux Toolkit, React Query, Vite 8  
**Storage**: N/A (data fetched from REST API)  
**Testing**: Vitest (designated but not yet configured — user explicitly requested test plan)  
**Target Platform**: Web (SPA, modern browsers)  
**Project Type**: Web application (SPA)  
**Performance Goals**: Page load + first data render < 2 seconds  
**Constraints**: Pure CSS only (CSS Modules), no Tailwind, no CSS-in-JS, no external icon/UI libraries. All icons as custom SVG React components.  
**Scale/Scope**: 1 new page, ~8 new components, 1 API integration (React Query, no Redux slice)

**API Endpoint**: `GET /api/subscription-history`  
**Base URL**: `http://10.27.101.141:5115`  
**Query Parameters**: `page` (int32), `pageSize` (int32), `query` (string), `statusFilter` (string), `fromDate` (date-time), `toDate` (date-time), `orderBy` (string), `orderDirection` (string)  
**Response Shape**:
```
{
  items: SubscriptionEvent[],
  totalCount: number,
  page: number | null,
  pageSize: number | null,
  totalPages: number | null
}
```
**SubscriptionEvent fields**: id, timestamp, clientName, accountNumber, strategyName, equityConnect (decimal), equityDisconnect (decimal | null), actionType ("Subscribe" | "Unsubscribe"), status (Active | Approved | Pending | Inactive | New | Terminated | Connecting | Withdraw)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Type Safety | PASS | All components use TypeScript strict. API response typed with explicit interfaces. Redux slice uses typed hooks (`useAppDispatch`, `useAppSelector`). No `any` types. |
| II. Performance-First | PASS | Zero new runtime dependencies. React Query handles caching/deduplication. Server-side pagination limits payload. CSV export built in-house, no external library. |
| III. Pure CSS & Component Scoping | PASS | Every new component gets a co-located `.module.css` file. Design tokens consumed via CSS custom properties from `tokens.css`. No Tailwind/CSS-in-JS. Icons as custom SVG components. |
| IV. Accessible HTML Semantics | PASS | Table uses `<table>/<thead>/<tbody>/<tr>/<th>/<td>`. Sort buttons in `<th>` are `<button>` elements. Pagination uses `<nav>` with `aria-label`. Inputs have proper labels. |
| V. Functional Architecture | PASS | All function components. Server state via React Query. Filter/sort/pagination state can be local (`useState`) or URL-synced. No class components. |

No violations. Complexity Tracking not needed.

## Project Structure

### Documentation (this feature)

```text
specs/003-subscription-history/
├── plan.md                          # This file
├── research.md                      # Phase 0 output
├── data-model.md                    # Phase 1 output
├── quickstart.md                    # Phase 1 output (includes test plan)
├── contracts/                       # Phase 1 output
│   └── subscription-history-api.md  # API contract
├── api_specifications/
│   └── subscription-history.txt     # Raw Swagger response (provided by user)
└── tasks.md                         # Phase 2 output (from /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── components/
│   └── ui/
│       ├── icons/
│       │   ├── IconSort.tsx              # NEW: Table sort indicator icon
│       │   ├── IconSearch.tsx            # NEW: Magnifying glass icon
│       │   ├── IconCalendar.tsx          # NEW: Calendar icon for date picker
│       │   ├── IconDownload.tsx          # NEW: Download icon for export
│       │   ├── IconChevronLeft.tsx       # NEW: Pagination prev arrow
│       │   ├── IconChevronRight.tsx      # NEW: Pagination next arrow
│       │   └── IconClose.tsx             # NEW: X icon for clear button
│       ├── Pagination/
│       │   ├── Pagination.tsx            # NEW: Reusable pagination component
│       │   └── Pagination.module.css
│       ├── DataTable/
│       │   ├── DataTable.tsx             # NEW: Reusable sortable table component
│       │   └── DataTable.module.css
│       ├── SearchInput/
│       │   ├── SearchInput.tsx           # NEW: Search input with icon
│       │   └── SearchInput.module.css
│       ├── DateRangePicker/
│       │   ├── DateRangePicker.tsx        # NEW: Date range filter
│       │   └── DateRangePicker.module.css
│       ├── StatusDropdown/
│       │   ├── StatusDropdown.tsx         # NEW: Status filter dropdown
│       │   └── StatusDropdown.module.css
│       └── Button/                        # EXISTING
├── features/
│   └── subscription-history/
│       ├── SubscriptionHistoryPage/
│       │   ├── SubscriptionHistoryPage.tsx       # NEW: Main page component
│       │   └── SubscriptionHistoryPage.module.css
│       ├── api/
│       │   └── subscriptionHistoryApi.ts         # NEW: React Query hook + fetch function
│       ├── types.ts                              # NEW: SubscriptionEvent, filter/sort/pagination types
│       └── utils/
│           ├── formatCurrency.ts                 # NEW: European currency formatting
│           ├── formatTimestamp.ts                 # NEW: Timestamp splitting (date + time)
│           └── exportCsv.ts                      # NEW: CSV generation + download trigger
├── store/
│   ├── hooks.ts                                  # EXISTING: useAppDispatch, useAppSelector
│   └── index.ts                                  # EXISTING
├── styles/
│   ├── tokens.css                                # EXISTING (updated in 002)
│   ├── typography.css                             # EXISTING
│   └── global.css                                # EXISTING
├── App.tsx                                        # MODIFY: Add route/render for SubscriptionHistoryPage
└── main.tsx                                       # EXISTING
```

**Structure Decision**: Single project SPA. New feature module at `src/features/subscription-history/` following the existing pattern from `src/features/auth/` and `src/features/dashboard/`. Reusable UI components at `src/components/ui/`.

## Test Plan

The user explicitly requested a test plan. Tests use Vitest (the project's designated test runner).

### Unit Tests

| Test | File | What it verifies |
|------|------|-----------------|
| `formatCurrency` | `src/features/subscription-history/utils/formatCurrency.test.ts` | Formats `12500` → `"12.500,00 €"`, `8750.5` → `"8.750,50 €"`, `0` → `"0,00 €"`, `null` → `"-"` |
| `formatTimestamp` | `src/features/subscription-history/utils/formatTimestamp.test.ts` | Splits `"2026-04-13T10:30:00"` into `{ date: "13.4.2026", time: "10:30:00" }` |
| CSV export | `src/features/subscription-history/utils/exportCsv.test.ts` | Generates correct CSV string from SubscriptionEvent array |

### Component Tests

| Test | File | What it verifies |
|------|------|-----------------|
| Pagination | `src/components/ui/Pagination/Pagination.test.tsx` | Renders page numbers, ellipsis, disables prev on page 1, calls onPageChange |
| DataTable | `src/components/ui/DataTable/DataTable.test.tsx` | Renders headers, rows, sort icons; calls onSort on header click |
| SearchInput | `src/components/ui/SearchInput/SearchInput.test.tsx` | Debounces input, calls onSearch after delay |
| StatusDropdown | `src/components/ui/StatusDropdown/StatusDropdown.test.tsx` | Renders options, calls onChange, shows selected value |

### Integration Tests

| Test | File | What it verifies |
|------|------|-----------------|
| SubscriptionHistoryPage | `src/features/subscription-history/SubscriptionHistoryPage/SubscriptionHistoryPage.test.tsx` | Full page render with mocked API: data loads, filters work, sort works, pagination works, export triggers download |

### Manual Test Checklist (post-implementation)

1. Navigate to page — table loads within 2 seconds with 10 rows
2. Verify all 7 columns display correct data with proper formatting
3. Timestamps show date in white, time in muted grey
4. Currency values display European format (e.g., "12.500,00 €")
5. Null equity disconnect displays "-"
6. Long client/strategy names truncate with ellipsis
7. Type in search — table filters after debounce
8. Set date range — table filters by date
9. Select status from dropdown — table filters by status
10. Click Clear — all filters reset
11. Click column headers — rows reorder (asc → desc → default)
12. Change page — new data loads, active page highlights blue
13. Change results per page dropdown — table refreshes
14. Click Export — CSV file downloads
15. Apply filters + export — CSV contains only filtered data
16. Disconnect network — error state with retry button appears
17. Empty result set — "No results found" message displays
