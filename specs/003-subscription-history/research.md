# Research: Subscription History Page

## R1: React Query Integration Pattern

**Decision**: Use React Query (`@tanstack/react-query`, already installed) with a custom hook `useSubscriptionHistory` that wraps the API call. The hook accepts filter/sort/pagination params and returns `{ data, isLoading, isError, refetch }`.

**Rationale**: React Query is already a project dependency and the constitution mandates it for all data fetching ("all data fetching MUST go through React Query; no raw fetch calls in components"). It provides caching, deduplication, background refetching, and loading/error states out of the box.

**Alternatives considered**: Raw `fetch` in a `useEffect` — rejected per constitution. Redux Toolkit RTK Query — rejected because React Query is already the project standard.

## R2: State Management Strategy

**Decision**: Use React Query for server state (API data). Use local component state (`useState`) for filter/sort/pagination UI state within the page. No Redux slice needed for this feature.

**Rationale**: The subscription history data is server state, not global application state. Filters, sort, and pagination are page-local concerns. React Query's query key strategy (`['subscription-history', { page, pageSize, query, statusFilter, fromDate, toDate, orderBy, orderDirection }]`) automatically refetches when any parameter changes.

**Alternatives considered**: Redux slice for filter state — rejected because this state is only used by one page. URL search params for filter persistence — reasonable but adds complexity beyond the spec requirements; can be added later.

## R3: European Currency Formatting

**Decision**: Implement a `formatCurrency(value: number | null): string` utility. Use `Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })` for the number formatting, then append ` €`. Return `"-"` for null values.

**Rationale**: `Intl.NumberFormat` is a browser built-in — zero dependency, handles the period-as-thousands and comma-as-decimal European convention natively. The `de-DE` locale matches the format shown in the Figma design (e.g., "1.000.000,00").

**Alternatives considered**: Manual string formatting — rejected because `Intl.NumberFormat` is more robust and handles edge cases (negative numbers, rounding). External library (numeral.js) — rejected per constitution (no unnecessary dependencies).

## R4: Timestamp Display Format

**Decision**: Implement a `formatTimestamp(iso: string): { date: string; time: string }` utility. Parse the ISO string and format date as `D.M.YYYY` and time as `HH:MM:SS`. The date part renders in primary text color, time in muted.

**Rationale**: The Figma design shows "22.1.2021 21:56:34" with the time portion in a lighter color (`#A9B9CD` / Text-80). The European date format (day.month.year) matches the locale. Using native `Date` parsing avoids external dependencies.

**Alternatives considered**: `date-fns` — rejected per constitution (unnecessary dependency). `Intl.DateTimeFormat` — considered but the specific `D.M.YYYY` format without leading zeros is easier to produce with manual formatting.

## R5: CSV Export Implementation

**Decision**: Implement client-side CSV generation. When the user clicks Export, fetch all filtered data (using the same filter params but without pagination), convert to CSV string using a `generateCsv` utility, and trigger a browser download via a Blob URL.

**Rationale**: No dedicated export endpoint exists on the backend. Client-side CSV is zero-dependency and gives the user immediate feedback. The dataset size (100 records in current sample) is well within browser memory limits.

**Alternatives considered**: Server-side export endpoint — doesn't exist. External CSV library (papaparse) — rejected per constitution. Excel format — more complex, CSV is sufficient for the Export button shown in Figma.

## R6: Date Range Picker Implementation

**Decision**: Build a simple date range picker using native `<input type="date">` elements styled to match the Figma design (hidden native input, custom button trigger with calendar icon showing formatted date). No external date picker library.

**Rationale**: The Figma design shows two date buttons with calendar icons displaying dates in `DD/MM/YYYY` format. Native date inputs provide the calendar popup. The custom styling wraps the native input to match the dark theme.

**Alternatives considered**: External date picker library (react-datepicker) — rejected per constitution. Fully custom calendar component — over-engineered for this use case; can be upgraded later if needed.

## R7: Search Debouncing

**Decision**: Implement debounced search using a custom `useDebounce` hook (simple `setTimeout`-based). Debounce delay: 300ms. The search input updates local state immediately (for responsiveness), but the API query only fires after the debounce.

**Rationale**: Without debouncing, every keystroke triggers an API call. 300ms is the standard UX threshold — fast enough to feel responsive, slow enough to batch keystrokes.

**Alternatives considered**: External debounce library (lodash.debounce) — rejected per constitution. No debounce — rejected because it would spam the API.

## R8: Sorting Behaviour

**Decision**: Tri-state sort: click a column header cycles none → ascending → descending → none. Only one column can be sorted at a time. The sort icon updates to indicate direction. Sorting is server-side — pass `orderBy` (column field name) and `orderDirection` ("asc" or "desc") to the API.

**Rationale**: The Figma design shows sort icons on every column header. Server-side sorting is preferred because the data is paginated — client-side sorting would only sort the current page, which is misleading.

**Alternatives considered**: Multi-column sort — rejected because the API takes single `orderBy`/`orderDirection` params. Client-side sort — rejected because it only sorts the current page of server-paginated data.

## R9: Vitest Configuration

**Decision**: Add Vitest to devDependencies along with `@testing-library/react` and `@testing-library/jest-dom` for component testing. Configure in `vite.config.ts` using the Vitest plugin. Add `jsdom` as the test environment.

**Rationale**: The constitution designates Vitest as the test framework. `@testing-library/react` is the idiomatic React testing approach — it tests components by user interaction rather than implementation details.

**Alternatives considered**: Jest — explicitly forbidden by constitution. Cypress component testing — too heavy for unit/component tests.
