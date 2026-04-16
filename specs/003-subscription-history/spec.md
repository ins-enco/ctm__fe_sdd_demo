# Feature Specification: Subscription History Page

**Feature Branch**: `003-subscription-history`  
**Created**: 2026-04-16  
**Status**: Draft  
**Input**: User description: "Implement Subscription History page from Figma design with SubscriptionHistory API endpoint"  
**Figma Source**: [CTM Dashboard — Subscription History](https://www.figma.com/design/3Zf82RMZ2giL3FjMKGM7uO/CTM-Dashboard-Changes-Final?node-id=3184-21034&m=dev)  
**API Swagger**: http://10.27.101.141:5115/swagger/index.html (SubscriptionHistory endpoint)  
**API Spec**: [api_specifications/subscription-history.txt](api_specifications/subscription-history.txt)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Subscription History Table (Priority: P1)

An admin user navigates to the Subscription History page and sees a paginated table listing all subscription events. Each row displays the timestamp, client name, account number, strategy name, equity at connection, equity at disconnection, and the action taken (Subscribe or Unsubscribe). The table loads data from the SubscriptionHistory backend endpoint.

**Why this priority**: The table is the core of this page — without it, there is no feature. It delivers immediate value by giving admins visibility into subscription activity.

**Independent Test**: Can be fully tested by navigating to the page, verifying the table renders with correct columns, data loads from the backend, and rows display all 7 fields accurately.

**Acceptance Scenarios**:

1. **Given** the admin is logged in, **When** they navigate to the Subscription History page, **Then** they see a table with columns: Timestamp, Client, Acc nr, Strategy, Equity connect, Equity Disconnect, Action.
2. **Given** subscription data exists, **When** the page loads, **Then** each row displays the timestamp (date in primary text color, time in muted text color), client name, account number, strategy name, equity values in European currency format (e.g., "1.000.000,00 €"), and the action ("Subscribe" or "Unsubscribe").
3. **Given** the page loads, **When** data is still being fetched, **Then** a loading indicator is displayed in place of the table rows.
4. **Given** the backend returns an error, **When** the page tries to load data, **Then** a user-friendly error message is shown with an option to retry.

---

### User Story 2 - Filter and Search Subscriptions (Priority: P2)

An admin wants to narrow down the subscription history to find specific records. They can search by keyword (client name, account number, strategy), filter by date range using a start/end date picker, and filter by status using a dropdown. A "Clear" button resets all filters.

**Why this priority**: Filtering transforms a static data dump into a useful investigation tool. Without it, admins with hundreds of records cannot find what they need.

**Independent Test**: Can be fully tested by entering a search term, adjusting date range, selecting a status, verifying the table updates, and then clicking Clear to reset.

**Acceptance Scenarios**:

1. **Given** the table is loaded, **When** the admin types "Chromec" in the search input, **Then** only rows where the client name, account number, or strategy contains "Chromec" are displayed.
2. **Given** the table is loaded, **When** the admin sets the date range to 01/01/2024 — 01/01/2025, **Then** only subscription events within that date range are shown.
3. **Given** the table is loaded, **When** the admin selects a status from the Status dropdown (options: Active, Approved, Pending, Inactive, New, Terminated, Connecting, Withdraw), **Then** only rows matching that status are shown.
4. **Given** filters are active, **When** the admin clicks "Clear", **Then** all filters are reset and the full unfiltered dataset is displayed.
5. **Given** a search is entered, **When** no results match, **Then** an empty state message is displayed (e.g., "No results found").

---

### User Story 3 - Sort Table Columns (Priority: P2)

An admin wants to reorder the table to find the most recent events or largest equity values. Every column header has a sort toggle that cycles through ascending, descending, and default order.

**Why this priority**: Sorting is essential for data analysis — admins need to quickly identify trends, latest events, or highest-value subscriptions.

**Independent Test**: Can be fully tested by clicking each column header and verifying the table reorders correctly.

**Acceptance Scenarios**:

1. **Given** the table is loaded, **When** the admin clicks the "Timestamp" column header, **Then** rows are sorted by timestamp in ascending order; clicking again sorts descending; clicking a third time returns to default.
2. **Given** the table is loaded, **When** the admin clicks "Equity connect", **Then** rows are sorted by equity connect value numerically.
3. **Given** the table is sorted by one column, **When** the admin clicks a different column header, **Then** the sort switches to the new column and the previous sort is removed.

---

### User Story 4 - Paginate Results (Priority: P2)

An admin viewing a large dataset navigates between pages using pagination controls at the bottom of the table. They can also change the number of results displayed per page.

**Why this priority**: Pagination prevents performance degradation on large datasets and keeps the UI manageable.

**Independent Test**: Can be fully tested by navigating between pages, verifying data changes, and changing the results-per-page dropdown.

**Acceptance Scenarios**:

1. **Given** the table has more rows than the page size, **When** the page loads, **Then** pagination controls are shown below the table with page numbers, previous/next arrows, and an ellipsis for large page ranges.
2. **Given** the admin is on page 1, **When** they click page 2, **Then** the table shows the second page of results and page 2 is highlighted.
3. **Given** the results-per-page dropdown is set to 10, **When** the admin changes it to 25, **Then** the table refreshes showing 25 rows per page and pagination updates accordingly.
4. **Given** the admin is on the first page, **When** they look at the previous page button, **Then** it is disabled.

---

### User Story 5 - Export Subscription Data (Priority: P3)

An admin wants to download the current subscription history (respecting active filters) as a file for offline analysis or reporting.

**Why this priority**: Export is a convenience feature for offline workflows — valuable but not critical for core page functionality.

**Independent Test**: Can be fully tested by clicking the "Export" button and verifying a file downloads with the correct data.

**Acceptance Scenarios**:

1. **Given** the table is loaded with data, **When** the admin clicks the "Export" button, **Then** a file (CSV or Excel) is downloaded containing the currently visible/filtered subscription data.
2. **Given** filters are active, **When** the admin clicks Export, **Then** only the filtered dataset is exported.

---

### Edge Cases

- What happens when the subscription history is empty (no records at all)? An empty state message should be displayed within the table card (e.g., "No subscription history found").
- What happens when the backend is unreachable? A connection error message is shown with a retry option.
- What happens when equity values are zero or null? Display "0,00 €" for zero and "-" for null/missing values.
- What happens when the date range start is after the end date? The system should prevent invalid date ranges or show a validation message.
- What happens when the user navigates to a page number that no longer exists after filtering? Automatically reset to page 1.
- What happens when client name or strategy name is extremely long (100+ characters)? Text is truncated with ellipsis within the column width.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The page MUST display a "Subscription History" heading at the top of the content area.
- **FR-002**: The page MUST display a card containing a "CLIENT LIST" sub-heading and an "Export" action link.
- **FR-003**: The page MUST render a data table with 7 columns: Timestamp, Client, Acc nr, Strategy, Equity connect, Equity Disconnect, Action.
- **FR-004**: The Timestamp column MUST display the date in primary text color and the time in muted text color on the same line.
- **FR-005**: Equity values MUST be formatted in European notation with period as thousands separator and comma as decimal separator, followed by " €" (e.g., "1.000.000,00 €").
- **FR-006**: The Action column MUST display either "Subscribe" or "Unsubscribe" as plain text.
- **FR-007**: A search input MUST be provided that filters results by client name, account number, or strategy name.
- **FR-008**: A date range filter MUST be provided with start and end date pickers. The default state is empty (no date filter applied — all dates shown). When the user selects dates, the system MUST prevent selecting a start date after the end date.
- **FR-009**: A Status dropdown filter MUST be provided that filters by subscription status. The available status values are: Active, Approved, Pending, Inactive, New, Terminated, Connecting, and Withdraw.
- **FR-010**: A "Clear" button MUST reset all active filters to their default state.
- **FR-011**: Every column header MUST support click-to-sort functionality with ascending/descending toggle and a sort indicator icon.
- **FR-012**: Pagination controls MUST include: results-per-page dropdown (default 10), numbered page buttons with ellipsis for large ranges, and previous/next navigation arrows.
- **FR-013**: The Export button MUST trigger a download of the current (filtered) dataset.
- **FR-014**: The page MUST fetch data from the `GET /api/subscription-history` endpoint with the following server-side query parameters: `page`, `pageSize`, `query` (search), `statusFilter`, `fromDate`, `toDate`, `orderBy`, `orderDirection`.
- **FR-015**: The page MUST display a loading state while data is being fetched and an error state with retry capability if the fetch fails.
- **FR-016**: Long text in Client and Strategy columns MUST be truncated with ellipsis when overflowing the column width, as the backend may return names exceeding 100 characters.

### Key Entities

- **Subscription Event**: A single subscription history record with fields: id (unique identifier), timestamp (datetime), clientName (text, can be 100+ chars), accountNumber (text, e.g., "ACC-001"), strategyName (text, can be 100+ chars), equityConnect (decimal number), equityDisconnect (decimal number or null), actionType ("Subscribe" or "Unsubscribe"), status (one of: Active, Approved, Pending, Inactive, New, Terminated, Connecting, Withdraw).
- **Filter State**: The current set of active filters: search query (text, maps to `query` param), date range start (datetime, maps to `fromDate`), date range end (datetime, maps to `toDate`), selected status (maps to `statusFilter`).
- **Pagination State**: Current page number (`page`), results per page (`pageSize`), total results count (`totalCount`), total pages (`totalPages`). Default page size is 10.
- **Sort State**: Active sort column (`orderBy`) and sort direction (`orderDirection`).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The Subscription History page loads and displays the first page of data within 2 seconds of navigation.
- **SC-002**: 100% of table columns match the Figma design specification (correct column names, widths, and content formatting).
- **SC-003**: Admins can find a specific subscription record using search or filters within 15 seconds.
- **SC-004**: All filter combinations (search + date range + status) produce correct results with zero false inclusions or exclusions.
- **SC-005**: Pagination correctly navigates through the full dataset with no missing or duplicate rows across pages.
- **SC-006**: The exported file contains exactly the rows matching the current filter state.
- **SC-007**: The page displays appropriate feedback for all states: loading, error, empty results, and successful data load.

## Assumptions

- The admin user is already authenticated — this page does not handle login flows.
- The `GET /api/subscription-history` endpoint supports server-side pagination (`page`, `pageSize`), sorting (`orderBy`, `orderDirection`), and filtering (`query`, `statusFilter`, `fromDate`, `toDate`) — confirmed from Swagger docs.
- The sidebar navigation and top menu bar are shared layout components that already exist or will be built separately — this spec covers only the main content area.
- Currency values from the backend are numeric (e.g., `12500`, `8750.5`) — formatting to European notation (e.g., "12.500,00 €") is done on the frontend.
- The `status` field (Active, Approved, Pending, Inactive, New, Terminated, Connecting, Withdraw) is distinct from `actionType` (Subscribe/Unsubscribe). The Status dropdown filters by `status`, while the Action column displays `actionType`.
- The `accountNumber` field is a string (e.g., "ACC-001"), displayed as-is in the "Acc nr" column.
- When `page`/`pageSize` params are omitted, the API returns all records with `page`, `pageSize`, and `totalPages` as null — the frontend must always send pagination params.
- The date range picker uses a calendar-style selection matching the Figma design (calendar icon buttons with date display).
- Export format defaults to CSV generated client-side from the current filtered data, unless a dedicated export endpoint exists on the backend.
