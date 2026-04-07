# Feature Specification: Sign In & User Profile Demo Pages

**Feature Branch**: `001-signin-profile-demo`
**Created**: 2026-04-07
**Status**: Draft
**Input**: User description: "Build a 2-page demo website (Sign In + User Profile) implementing an existing Figma design. Auth is simulated by an in-memory mock module with hardcoded demo credentials — no backend required."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Successful Sign In (Priority: P1)

A visitor arrives at the Sign In page and authenticates using valid demo credentials.
They enter a valid email and password, click "Sign in", and are taken to their personal
User Profile (dashboard) page.

**Why this priority**: This is the foundational interaction — nothing else is accessible
without a successful sign-in. It is the primary value delivered by the feature.

**Independent Test**: Can be fully tested by loading the Sign In page, entering the
hardcoded demo email and password, clicking "Sign in", and verifying the User Profile
page is shown with the correct user's name.

**Acceptance Scenarios**:

1. **Given** the Sign In page is loaded, **When** the user enters the correct demo email and password and clicks "Sign in", **Then** the User Profile (dashboard) page is displayed with the authenticated user's name in the welcome greeting and avatar.
2. **Given** the Sign In page is loaded, **When** the user submits the form with the correct credentials, **Then** the "Sign in" button indicates an in-progress state (e.g., disabled) until the page transition completes.
3. **Given** the user is on the User Profile page, **When** they reload the page, **Then** the session is preserved and the dashboard remains visible (in-memory session for the duration of the browser tab).

---

### User Story 2 - Failed Sign In (Priority: P2)

A visitor enters incorrect credentials and receives a clear, actionable error message
without leaving the Sign In page.

**Why this priority**: Error handling is required for a credible authentication demo
and prevents user confusion when the wrong credentials are used.

**Independent Test**: Can be tested by submitting any email/password combination that
does not match the hardcoded demo credentials and verifying an error message appears
on the Sign In page.

**Acceptance Scenarios**:

1. **Given** the Sign In page is loaded, **When** the user submits an incorrect email or password, **Then** an inline error message is displayed on the page explaining the credentials are invalid.
2. **Given** an error message is displayed, **When** the user begins typing in either input field, **Then** the error message clears so the user can attempt again without distraction.
3. **Given** the Sign In page is loaded, **When** the user submits the form with one or both fields empty, **Then** a validation message is shown indicating the missing field(s) before any authentication attempt is made.

---

### User Story 3 - User Profile Dashboard View (Priority: P3)

An authenticated user lands on the User Profile dashboard and sees their personal
welcome message, a summary of portfolio statistics, and an empty accounts panel with
a clear call-to-action.

**Why this priority**: The dashboard is the destination after sign-in. This story
validates the profile page renders correctly for the authenticated identity and displays
meaningful (even if zeroed) data.

**Independent Test**: Can be tested independently by entering the dashboard with a mock
authenticated session and verifying all four stat cards, the welcome greeting, the empty
accounts panel, and the user avatar are rendered correctly.

**Acceptance Scenarios**:

1. **Given** the user is authenticated, **When** the User Profile page loads, **Then** the welcome greeting displays "Welcome, [First Name]!" using the name from the demo credentials.
2. **Given** the User Profile page is visible, **When** it loads, **Then** four dashboard stat cards are displayed: Total Equity (€0,00), Accounts (0), Overall Net P/L (0.0%), and Overall Profit (€0,00).
3. **Given** the User Profile page is visible, **When** no trading accounts are linked, **Then** an "Add Metatrader Account" call-to-action is shown centred in the accounts panel.
4. **Given** the User Profile page is visible, **When** the user inspects the top-right user menu, **Then** their initials are displayed in the avatar component.

---

### Edge Cases

- What happens when the user navigates directly to the dashboard URL without being authenticated? The Sign In page MUST be shown instead.
- What happens when the browser tab is closed and reopened? The in-memory session ends and the user MUST see the Sign In page on the next visit.
- What happens on viewport widths narrower than the 1440px design baseline? The layout MUST not break or clip critical content at viewports down to 768px wide.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST display the Sign In page as the default entry point when no authenticated session exists.
- **FR-002**: The Sign In page MUST contain an email input field, a password input field (with a show/hide toggle), and a "Sign in" submit button.
- **FR-003**: The system MUST authenticate the user against a fixed set of in-memory demo credentials (at minimum one valid email/password pair) — no network call to a backend is made.
- **FR-004**: Upon successful authentication, the system MUST navigate the user to the User Profile page without a full page reload.
- **FR-005**: Upon failed authentication (wrong credentials), the system MUST display an inline error message on the Sign In page and keep the user on that page.
- **FR-006**: Upon submitting the form with an empty field, the system MUST display a validation message for the missing field before attempting authentication.
- **FR-007**: The User Profile page MUST display a personalised welcome greeting using the authenticated user's first name.
- **FR-008**: The User Profile page MUST display four summary stat cards: Total Equity, Accounts, Overall Net P/L, and Overall Profit — all at their zero/default display values.
- **FR-009**: The User Profile page MUST display an empty accounts panel with an "Add Metatrader Account" call-to-action when no accounts are linked.
- **FR-010**: The User Profile page MUST display the authenticated user's initials in the top-right avatar component.
- **FR-011**: A collapsed sidebar navigation MUST be present on the User Profile page with at least one active and one inactive navigation icon.
- **FR-012**: Both pages MUST reproduce the visual design specified in the Figma file, including the CTM logo, background imagery, typography (Manrope font family), card styles, and colour palette.
- **FR-013**: Both pages MUST include a footer with legal disclaimer text and navigation links (Imprint, Privacy policy, Terms of service, T & C).
- **FR-014**: The Sign In page MUST include a "Forgot password?" link, a "Don't have an account? Sign up" header link, and a "Need help? Contact support" link — all decorative for the demo.
- **FR-015**: Unauthenticated access to the User Profile page MUST redirect the user to the Sign In page.

### Key Entities

- **Demo User**: A hardcoded identity with at minimum: email address, password, first name, last name, and display initials derived from the name.
- **Session**: An in-memory flag indicating whether a Demo User is currently authenticated. Persists only for the lifetime of the current browser tab.
- **Stat Card**: A display-only summary widget showing an uppercase label and a numeric value (zero/default for this demo).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user with the correct demo credentials can complete the Sign In flow and arrive at the User Profile page in under 3 seconds on a standard desktop browser.
- **SC-002**: A user who enters wrong credentials sees an error message within 1 second of submitting the form.
- **SC-003**: All visual elements on both pages match the Figma design at the reference viewport of 1440px wide — no missing components, misaligned elements, or incorrect colours.
- **SC-004**: 100% of functional requirements (FR-001 through FR-015) are met and manually verifiable before the feature is considered complete.
- **SC-005**: Unauthenticated access to the dashboard is blocked in 100% of test attempts; the Sign In page is shown instead.

## Assumptions

- A single hardcoded demo user is sufficient (e.g., email: `demo@ctm.com`, password: `Demo1234`); no multi-user or account-creation flows are in scope.
- The Manrope font is loaded from a public CDN (e.g., Google Fonts); font licensing is pre-approved for this demo context.
- All stat card values are hardcoded to zero/default display states; no live data, charting, or API integration is required.
- The "Forgot password?", "Sign up", "Contact support", and all footer navigation links are non-functional placeholders — clicking them produces no navigation or action.
- The "Add Metatrader Account" button in the empty accounts panel is decorative; clicking it produces no action for this demo.
- The password visibility toggle (eye icon) in the password field IS functional — it toggles the password between hidden and visible text.
- The grid/list view toggle on the dashboard IS rendered as per the Figma design but does not need to change content in this demo.
- The language selector in the top-right user menu is decorative; clicking it produces no action.
- Viewport widths below 768px are out of scope; the design baseline is 1440px wide.
- Background imagery and decorative assets (blurred glow circles, candlestick chart graphic) are sourced from the Figma design file assets.
