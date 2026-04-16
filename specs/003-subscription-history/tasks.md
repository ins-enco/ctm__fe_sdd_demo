# Tasks: Subscription History Page

**Input**: Design documents from `/specs/003-subscription-history/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included — user explicitly requested a test plan.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Configure test tooling and create shared types/utilities needed by all stories.

- [x] T001 Install Vitest and testing-library dev dependencies by running `npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom`
- [x] T002 Configure Vitest in vite.config.ts — add test config with jsdom environment, globals: true, setup file for @testing-library/jest-dom
- [x] T003 Create Vitest setup file at src/test/setup.ts importing @testing-library/jest-dom
- [x] T004 Add `"test": "vitest run"` script to package.json
- [x] T005 Create TypeScript type definitions for SubscriptionEvent, StatusType, SubscriptionHistoryResponse, SubscriptionHistoryParams, SortState, and FilterState in src/features/subscription-history/types.ts
- [x] T006 [P] Create formatCurrency utility in src/features/subscription-history/utils/formatCurrency.ts — use Intl.NumberFormat('de-DE') for European notation, append " €", return "-" for null
- [x] T007 [P] Create formatTimestamp utility in src/features/subscription-history/utils/formatTimestamp.ts — split ISO string into { date: "D.M.YYYY", time: "HH:MM:SS" }
- [x] T008 [P] Create useDebounce custom hook in src/features/subscription-history/utils/useDebounce.ts — 300ms delay
- [x] T009 Verify setup by running `npm run build` and `npm run lint`

**Checkpoint**: Test tooling configured, shared types and utilities ready.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create the API integration layer and reusable SVG icons that all stories depend on.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T010 Create API fetch function and React Query hook `useSubscriptionHistory` in src/features/subscription-history/api/subscriptionHistoryApi.ts — accepts SubscriptionHistoryParams, returns SubscriptionHistoryResponse, uses query key `['subscription-history', params]`
- [x] T011 [P] Create IconSearch SVG component in src/components/ui/icons/IconSearch.tsx — magnifying glass icon
- [x] T012 [P] Create IconCalendar SVG component in src/components/ui/icons/IconCalendar.tsx — calendar dots icon
- [x] T013 [P] Create IconDownload SVG component in src/components/ui/icons/IconDownload.tsx — download arrow icon
- [x] T014 [P] Create IconSort SVG component in src/components/ui/icons/IconSort.tsx — table sort indicator with asc/desc/neutral states via props
- [x] T015 [P] Create IconChevronLeft SVG component in src/components/ui/icons/IconChevronLeft.tsx — pagination prev arrow
- [x] T016 [P] Create IconChevronRight SVG component in src/components/ui/icons/IconChevronRight.tsx — pagination next arrow
- [x] T017 [P] Create IconClose SVG component in src/components/ui/icons/IconClose.tsx — X icon for clear button

**Checkpoint**: Foundation ready — API hook works, all icons available. User story implementation can begin.

---

## Phase 3: User Story 1 — View Subscription History Table (Priority: P1) 🎯 MVP

**Goal**: Display a paginated data table with 7 columns, loading/error states, and correct formatting. Data fetched from the SubscriptionHistory API.

**Independent Test**: Navigate to the page — table renders with 10 rows, timestamps split-coloured, currency in European format, null equity shows "-".

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T018 [P] [US1] Write unit tests for formatCurrency in src/features/subscription-history/utils/formatCurrency.test.ts — test 12500→"12.500,00 €", 8750.5→"8.750,50 €", 0→"0,00 €", null→"-"
- [x] T019 [P] [US1] Write unit tests for formatTimestamp in src/features/subscription-history/utils/formatTimestamp.test.ts — test ISO parsing, date format D.M.YYYY, time format HH:MM:SS
- [x] T019b [P] [US1] Write component tests for DataTable in src/components/ui/DataTable/DataTable.test.tsx — test renders headers from columns config, renders rows from data, renders sort icons per column, calls onSort callback on header click

### Implementation for User Story 1

- [x] T020 [P] [US1] Create DataTable component in src/components/ui/DataTable/DataTable.tsx and src/components/ui/DataTable/DataTable.module.css — renders `<table>` with `<thead>`/`<tbody>`, accepts columns config and rows data, supports sort icon display per column header, applies design tokens (Dark-80 bg, border-subtle dividers, Text-60 headers, Text-100 body)
- [x] T021 [US1] Create SubscriptionHistoryPage component in src/features/subscription-history/SubscriptionHistoryPage/SubscriptionHistoryPage.tsx and src/features/subscription-history/SubscriptionHistoryPage/SubscriptionHistoryPage.module.css — page layout with "Subscription History" heading (H5/22px Bold), card container (Dark-80 bg, 30px radius), "CLIENT LIST" sub-heading with a disabled/placeholder Export button (icon + text, wired in US5), loading spinner, error state with retry button
- [x] T022 [US1] Wire SubscriptionHistoryPage to useSubscriptionHistory hook — pass default params (page=1, pageSize=10), render DataTable with API response items, apply formatCurrency to equityConnect/equityDisconnect columns, apply formatTimestamp to timestamp column with split-colour rendering (date in Text-100, time in Text-80)
- [x] T023 [US1] Add SubscriptionHistoryPage to App.tsx — render the page (replace or add alongside existing content)
- [x] T024 [US1] Run tests for US1: `npx vitest run formatCurrency formatTimestamp` — verify all pass

**Checkpoint**: Subscription History page renders with formatted data table. MVP complete.

---

## Phase 4: User Story 2 — Filter and Search Subscriptions (Priority: P2)

**Goal**: Add search input, date range picker, status dropdown, and clear button. All filters send server-side query params.

**Independent Test**: Type in search, set date range, select status — table filters. Click Clear — filters reset.

### Tests for User Story 2 ⚠️

- [x] T025 [P] [US2] Write component tests for SearchInput in src/components/ui/SearchInput/SearchInput.test.tsx — test debounced onSearch callback, placeholder rendering
- [x] T026 [P] [US2] Write component tests for StatusDropdown in src/components/ui/StatusDropdown/StatusDropdown.test.tsx — test option rendering (8 statuses + "All"), onChange callback

### Implementation for User Story 2

- [x] T027 [P] [US2] Create SearchInput component in src/components/ui/SearchInput/SearchInput.tsx and src/components/ui/SearchInput/SearchInput.module.css — input with IconSearch, uses useDebounce, calls onSearch prop after 300ms, styled per Figma (Dark-60 bg, 304px width, 42px height, 8px radius)
- [x] T028 [P] [US2] Create DateRangePicker component in src/components/ui/DateRangePicker/DateRangePicker.tsx and src/components/ui/DateRangePicker/DateRangePicker.module.css — two date inputs with IconCalendar, dash separator, styled per Figma (Dark-50 border, 6px radius), calls onFromDateChange/onToDateChange, defaults to empty (no date filter), validates that start date cannot be after end date (set min/max attributes accordingly)
- [x] T029 [P] [US2] Create StatusDropdown component in src/components/ui/StatusDropdown/StatusDropdown.tsx and src/components/ui/StatusDropdown/StatusDropdown.module.css — `<select>` styled as custom dropdown using existing CaretDownIcon from src/components/ui/icons/CaretDownIcon.tsx, options: All + 8 status values (Active, Approved, Pending, Inactive, New, Terminated, Connecting, Withdraw), 160px width, Dark-80 bg with Dark-50 border
- [x] T030 [US2] Add FilterState management to SubscriptionHistoryPage — add useState for query, statusFilter, fromDate, toDate; create Clear button with IconClose that resets all filters; pass filter params to useSubscriptionHistory; reset page to 1 when any filter changes
- [x] T031 [US2] Integrate SearchInput, DateRangePicker, StatusDropdown, and Clear button into SubscriptionHistoryPage filter bar — layout per Figma (search left, date+status+clear right, Dark-50 border-bottom separator)
- [x] T032 [US2] Run tests for US2: `npx vitest run SearchInput StatusDropdown` — verify all pass

**Checkpoint**: All filters work. Admins can search, date-filter, status-filter, and clear.

---

## Phase 5: User Story 3 — Sort Table Columns (Priority: P2)

**Goal**: Click column headers to sort ascending/descending/none. Sort is server-side via orderBy/orderDirection params.

**Independent Test**: Click "Timestamp" header — rows reorder. Click again — reverses. Click third time — default.

### Implementation for User Story 3

- [x] T033 [US3] Add SortState management to SubscriptionHistoryPage — useState for { column, direction }, tri-state toggle handler (none→asc→desc→none), pass orderBy/orderDirection to useSubscriptionHistory
- [x] T034 [US3] Update DataTable to accept onSort callback and current sort state — make column headers clickable `<button>` elements inside `<th>`, render IconSort with direction prop indicating current state, add aria-sort attribute for accessibility
- [x] T035 [US3] Wire sort state from SubscriptionHistoryPage to DataTable — map column keys to API field names (timestamp, clientName, accountNumber, strategyName, equityConnect, equityDisconnect, actionType)

**Checkpoint**: All 7 columns are sortable. Sort indicator shows on active column.

---

## Phase 6: User Story 4 — Paginate Results (Priority: P2)

**Goal**: Pagination controls at bottom — page numbers, prev/next arrows, results-per-page dropdown.

**Independent Test**: Navigate between pages, change page size — data updates correctly.

### Tests for User Story 4 ⚠️

- [x] T036 [P] [US4] Write component tests for Pagination in src/components/ui/Pagination/Pagination.test.tsx — test page rendering with ellipsis, prev/next disabled states, onPageChange callback, page count calculation

### Implementation for User Story 4

- [x] T037 [US4] Create Pagination component in src/components/ui/Pagination/Pagination.tsx and src/components/ui/Pagination/Pagination.module.css — accepts currentPage, totalPages, pageSize, onPageChange, onPageSizeChange; renders: page-size dropdown (10/25/50) with "results per page" label, page number buttons with ellipsis logic (1 2 3 ... 9), prev/next arrows using IconChevronLeft/IconChevronRight; active page styled with Blue-80 bg + Blue-80 border, inactive with Dark-80 bg + Dark-50 border; prev disabled on page 1, next disabled on last page
- [x] T038 [US4] Integrate Pagination into SubscriptionHistoryPage — add page/pageSize state, pass to useSubscriptionHistory, render Pagination below table with totalPages from API response, reset page to 1 on filter/sort changes
- [x] T039 [US4] Run tests for US4: `npx vitest run Pagination` — verify all pass

**Checkpoint**: Full pagination works. Admins can navigate pages and change page size.

---

## Phase 7: User Story 5 — Export Subscription Data (Priority: P3)

**Goal**: Click Export — CSV file downloads with filtered data.

**Independent Test**: Click Export — CSV downloads. Apply filter + export — only filtered data in CSV.

### Tests for User Story 5 ⚠️

- [x] T040 [P] [US5] Write unit tests for generateCsv in src/features/subscription-history/utils/exportCsv.test.ts — test CSV header row, data rows, null handling, European currency in CSV

### Implementation for User Story 5

- [x] T041 [US5] Create generateCsv and downloadCsv utilities in src/features/subscription-history/utils/exportCsv.ts — generateCsv converts SubscriptionEvent[] to CSV string with headers (Timestamp, Client, Acc nr, Strategy, Equity Connect, Equity Disconnect, Action, Status); downloadCsv creates Blob, generates URL, triggers download with filename "subscription-history-export.csv"
- [x] T042 [US5] Add Export button to SubscriptionHistoryPage — render in card header next to "CLIENT LIST" label, styled with IconDownload + underlined "Export" text (Text-80 color), on click: fetch all matching records (same filters but no pagination), generate CSV, trigger download
- [x] T043 [US5] Run tests for US5: `npx vitest run exportCsv` — verify all pass

**Checkpoint**: Export downloads CSV with correct filtered data.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, integration test, and cleanup.

- [x] T044 Write integration test for SubscriptionHistoryPage in src/features/subscription-history/SubscriptionHistoryPage/SubscriptionHistoryPage.test.tsx — mock API, test: data renders, search filters, sort toggles, pagination navigates, export triggers download, error state shows retry, empty state shows message
- [x] T045 Run full test suite: `npx vitest run` — verify all unit, component, and integration tests pass
- [x] T046 Run `npm run build` to verify clean production build with zero errors
- [x] T047 Run `npm run lint` to verify zero ESLint errors
- [x] T048 Verify visual match with Figma design in browser — check spacing, colours, typography, component layout against the design at node 3184:21034
- [x] T049 Run quickstart.md manual test scenarios (14 checks) in browser

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 (types needed for API hook)
- **US1 Table (Phase 3)**: Depends on Phase 2 (API hook + icons)
- **US2 Filters (Phase 4)**: Depends on Phase 2 (icons); can overlap with US1 for component work
- **US3 Sort (Phase 5)**: Depends on US1 (needs DataTable)
- **US4 Pagination (Phase 6)**: Depends on US1 (needs page rendering)
- **US5 Export (Phase 7)**: Depends on US1 (needs data); can run in parallel with US3/US4
- **Polish (Phase 8)**: Depends on all stories complete

### User Story Dependencies

- **US1 (P1)**: Depends on Foundational — no other story dependencies
- **US2 (P2)**: Depends on Foundational — independent of US1 for component building, integrates into page after US1
- **US3 (P2)**: Depends on US1 (needs DataTable component)
- **US4 (P2)**: Depends on US1 (needs page rendering)
- **US5 (P3)**: Depends on US1 (needs data access) — can parallel with US3/US4

### Within Each User Story

- Tests FIRST — write and verify they fail
- Components/utilities before page integration
- Integration/wiring last
- Run story-specific tests at end

### Parallel Opportunities

- T006 + T007 + T008 (utilities — different files)
- T011 through T017 (icons — all different files)
- T018 + T019 (US1 tests — different files)
- T025 + T026 (US2 tests — different files)
- T027 + T028 + T029 (US2 components — different files)
- US5 can run parallel with US3/US4

---

## Parallel Example: Phase 2

```bash
# Launch all icon tasks together:
T011: Create IconSearch in src/components/ui/icons/IconSearch.tsx
T012: Create IconCalendar in src/components/ui/icons/IconCalendar.tsx
T013: Create IconDownload in src/components/ui/icons/IconDownload.tsx
T014: Create IconSort in src/components/ui/icons/IconSort.tsx
T015: Create IconChevronLeft in src/components/ui/icons/IconChevronLeft.tsx
T016: Create IconChevronRight in src/components/ui/icons/IconChevronRight.tsx
T017: Create IconClose in src/components/ui/icons/IconClose.tsx
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1: Setup → types, utilities, test tooling
2. Phase 2: Foundational → API hook, icons
3. Phase 3: US1 → DataTable, page, formatting
4. **STOP and VALIDATE**: Table renders with data, loading/error states work

### Incremental Delivery

1. US1 → Table with data (MVP!)
2. US2 → Filters + search (table becomes useful)
3. US3 → Sorting (table becomes powerful)
4. US4 → Pagination (table scales)
5. US5 → Export (offline analysis)
6. Polish → Full test suite, visual QA

---

## Notes

- All components get co-located `.module.css` files per constitution
- All icons are custom SVG React components per constitution
- No external runtime dependencies added — only dev dependencies (Vitest, testing-library)
- Currency formatting uses built-in `Intl.NumberFormat`
- Date picker uses native `<input type="date">` with custom styling
- [P] tasks = different files, no dependencies
