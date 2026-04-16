# Quickstart: Subscription History Page

## Prerequisites

- `npm install` completed
- Backend API running at `http://10.27.101.141:5115`
- Dev server: `npm run dev`

## Verify Implementation

### Test 1: Page renders with data

1. Open the app in a browser
2. Navigate to the Subscription History page
3. **Expected**: Page title "Subscription History" visible, table shows 10 rows with all 7 columns

### Test 2: Currency formatting

1. Look at "Equity connect" column values
2. **Expected**: Numbers formatted as European notation: `12.500,00 €`, `8.750,50 €`
3. Look at "Equity Disconnect" for a Subscribe row
4. **Expected**: Displays `"-"` for null values

### Test 3: Timestamp formatting

1. Look at "Timestamp" column
2. **Expected**: Date portion (e.g., "13.4.2026") in white/light text, time portion (e.g., "10:30:00") in muted grey

### Test 4: Search filter

1. Type "Mueller" in the search input
2. Wait 300ms (debounce)
3. **Expected**: Table filters to show only rows where client name, account number, or strategy contains "Mueller"
4. Clear the search input
5. **Expected**: Full dataset returns

### Test 5: Status filter

1. Click the Status dropdown
2. Select "Active"
3. **Expected**: Table shows only rows with status "Active"
4. Click "Clear"
5. **Expected**: All statuses visible again

### Test 6: Date range filter

1. Set start date to 2026-03-01
2. Set end date to 2026-03-31
3. **Expected**: Only events from March 2026 are shown

### Test 7: Column sorting

1. Click "Timestamp" header
2. **Expected**: Rows sorted by timestamp ascending, sort icon updates
3. Click "Timestamp" header again
4. **Expected**: Rows sorted descending
5. Click a third time
6. **Expected**: Sort removed, default order

### Test 8: Pagination

1. Verify 10 results per page with pagination at bottom
2. Click page 2
3. **Expected**: Different rows appear, page 2 highlighted in blue
4. Change results per page to 25
5. **Expected**: 25 rows shown, pagination updates (fewer total pages)
6. **Expected**: Previous page button disabled on page 1

### Test 9: Export

1. Click the "Export" button
2. **Expected**: CSV file downloads
3. Open CSV — **Expected**: Contains column headers and all visible/filtered data
4. Apply a filter, then export again
5. **Expected**: CSV contains only filtered data

### Test 10: Error handling

1. Stop the backend server
2. Refresh the page
3. **Expected**: Error message displayed with a retry button
4. Start the backend server
5. Click retry
6. **Expected**: Data loads successfully

### Test 11: Empty state

1. Apply filters that match no records (e.g., search for "ZZZZZ")
2. **Expected**: "No results found" message displayed in the table area

### Test 12: Long text truncation

1. Find a row with a very long client name (100+ chars)
2. **Expected**: Name truncates with ellipsis, does not break layout

### Test 13: Build and lint

```bash
npm run build
npm run lint
```
**Expected**: Both pass with zero errors.

### Test 14: Automated tests

```bash
npx vitest run
```
**Expected**: All unit, component, and integration tests pass.
