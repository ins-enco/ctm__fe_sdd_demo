---
description: "Task list for Sign In & User Profile Demo Pages"
---

# Tasks: Sign In & User Profile Demo Pages

**Input**: Design documents from `/specs/001-signin-profile-demo/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

**Tests**: No test tasks — no tests in scope for this feature (per plan.md Technical Context).

**Organization**: Tasks are grouped by user story to enable independent implementation
and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Single SPA project at repository root
- Source at `src/` — path alias `@/` → `src/`
- Feature code under `src/features/` (auth + dashboard)
- Reusable primitives under `src/components/ui/`
- Global state under `src/store/`
- Global styles under `src/styles/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Scaffold the Vite + React 19 + TypeScript project and configure tooling.

- [x] T001 Scaffold Vite 8 + React 19 + TypeScript project at repository root using `npm create vite@latest . -- --template react-ts`
- [x] T002 Configure TypeScript strict mode in tsconfig.json and tsconfig.app.json — set `"strict": true`, `"noUncheckedIndexedAccess": true`, `"exactOptionalPropertyTypes": true`
- [x] T003 [P] Configure ESLint v9 flat config in eslint.config.js — add TypeScript-ESLint recommended rules, no-explicit-any, no unused vars
- [x] T004 [P] Create full source directory structure per plan: `src/assets/`, `src/components/ui/icons/`, `src/features/auth/mock/`, `src/features/auth/SignInPage/`, `src/features/dashboard/UserProfilePage/`, `src/store/`, `src/styles/`
- [x] T005 Configure `@/` path alias in vite.config.ts (`resolve.alias`) and tsconfig.app.json (`paths`) pointing to `src/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Global styles, asset registry, and Redux store skeleton — required before
any user story work can begin.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T006 [P] Create `src/styles/tokens.css` — define all Figma design tokens as CSS custom properties: colour palette (`--color-dark-90` through `--color-modal-stroke`), shadows (`--shadow-blue-btn`, `--shadow-z10`), typography scale (`--font-family`, `--font-size-*`, `--line-height-*`) per research.md § 3
- [x] T007 [P] Create `src/styles/global.css` — CSS reset (box-sizing, margin/padding zero, body background `var(--color-dark-90)`), import tokens.css; ensure this file is imported in `src/main.tsx`
- [x] T008 [P] Create `src/styles/typography.css` — import Manrope from Google Fonts (`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap')`), set `font-family: var(--font-family)` on body
- [x] T009 [P] Create `src/assets/figma.ts` — export all 15 named Figma CDN URL string constants: `ASSET_CTM_LOGO`, `ASSET_BG_SIGNIN`, `ASSET_BLUR_CIRCLE_MINI`, `ASSET_EYE_ICON`, `ASSET_BG_DASHBOARD`, `ASSET_CTM_LOGO_DASHBOARD`, `ASSET_BLUR_CIRCLE_LARGE`, `ASSET_FLAG_FR`, `ASSET_ICON_WALLET`, `ASSET_ICON_ARROWS_UP_DOWN`, `ASSET_ICON_TREND_UP`, `ASSET_ICON_SQUARES_FOUR`, `ASSET_ICON_LIST`, `ASSET_ICON_ADD`, `ASSET_ICON_CARET_DOWN` (see research.md § 5 for URLs)
- [x] T010 Create `src/store/index.ts` — call `configureStore({ reducer: {} })`, export `RootState = ReturnType<typeof store.getState>` and `AppDispatch = typeof store.dispatch`
- [x] T011 [P] Create `src/store/hooks.ts` — export `useAppDispatch: () => AppDispatch` and `useAppSelector: TypedUseSelectorHook<RootState>` using RTK's typed hook helpers
- [x] T012 Create `src/main.tsx` — mount React 19 app (`createRoot`) with `<Provider store={store}>` wrapping `<App />`; import `src/styles/global.css` and `src/styles/typography.css`

**Checkpoint**: Foundation ready — user story work can now begin.

---

## Phase 3: User Story 1 - Successful Sign In (Priority: P1) 🎯 MVP

**Goal**: A visitor can enter valid demo credentials and arrive at the User Profile page,
seeing their name in the welcome greeting and initials in the avatar.

**Independent Test**: Load the app → Sign In page visible → enter `demo@ctm.com` /
`Demo1234` → click "Sign in" → User Profile page appears with "Welcome, Christina!" and
"CS" avatar.

### Implementation for User Story 1

- [x] T013 [P] [US1] Define `DemoUser` interface and `DEMO_USER` constant (no password field) in `src/features/auth/mock/mockAuth.ts`
- [x] T014 [US1] Implement `authenticate(email: string, password: string): Promise<DemoUser | null>` in `src/features/auth/mock/mockAuth.ts` — compare against hardcoded `demo@ctm.com` / `Demo1234`, return `DEMO_USER` on match, `null` otherwise; function MUST never throw
- [x] T015 [P] [US1] Create `AuthState` interface (isAuthenticated, user, status, errorMessage) and `authSlice` with initial state and `signIn` async thunk (success path only) in `src/store/authSlice.ts` — thunk calls `authenticate()`, fulfills with `DemoUser`
- [x] T016 [US1] Register `authSlice.reducer` in `src/store/index.ts` under key `auth`; update `RootState` type to include `auth: AuthState`
- [x] T017 [P] [US1] Create `EyeIcon.tsx` and `EyeOffIcon.tsx` custom SVG components in `src/components/ui/icons/` — inline SVG, accepts optional `className` prop, `aria-hidden="true"`
- [x] T018 [P] [US1] Create `CaretDownIcon.tsx` custom SVG component in `src/components/ui/icons/CaretDownIcon.tsx` — inline SVG, 20×20px, `aria-hidden="true"`
- [x] T019 [P] [US1] Build `Button` component (`Button.tsx` + `Button.module.css`) in `src/components/ui/Button/` — implement `ButtonProps` interface from contracts/ui-contracts.md; primary variant uses blue radial gradient background (`#1766E5` → `#1440A1`), border `1px solid #5893D1`, shadow `var(--shadow-blue-btn)`, border-radius `6px`, Manrope SemiBold 14px, color `var(--color-text-100)`
- [x] T020 [US1] Build `Input` component (`Input.tsx` + `Input.module.css`) in `src/components/ui/Input/` — implement `InputProps` from contracts; label above input, input background `var(--color-dark-70)`, border `var(--color-dark-60)`, border-radius `8px`, height `42px`, Manrope Regular 16px placeholder; when `type="password"` render eye-toggle `<button>` (aria-label="Show/Hide password") using `EyeIcon`/`EyeOffIcon`; internal `useState` for visibility
- [x] T021 [P] [US1] Build shared `Footer` component (`Footer.tsx` + `Footer.module.css`) in `src/components/ui/Footer/` — two CFDs/regulatory disclaimer paragraphs (Manrope Regular 12px, `var(--color-text-60)`), row of four underlined nav links: Imprint, Privacy policy, Terms of service, T & C; all links decorative (`href="#"`, `onClick` preventDefault)
- [x] T022 [US1] Build `SignInPage` full layout (`SignInPage.tsx` + `SignInPage.module.css`) in `src/features/auth/SignInPage/` — page background `var(--color-dark-90)`; top background image strip (opacity 50%) from `ASSET_BG_SIGNIN`; CTM logo top-left from `ASSET_CTM_LOGO`; "Don't have an account? Sign up" top-right header link (decorative); login card (580px wide, `var(--color-dark-80)`, border `var(--color-modal-stroke)`, radius 12px, padding 40px) containing decorative blur circle (`ASSET_BLUR_CIRCLE_MINI`), "Login" heading (Manrope SemiBold 26px), email + password `<Input>` components, "Forgot password?" link, `<Button>` "Sign in" submit; legal consent text with underlined Terms/Privacy links; "Need help? Contact support" footer link; `<Footer>` component at page bottom
- [x] T023 [US1] Wire `SignInPage` to Redux in `src/features/auth/SignInPage/SignInPage.tsx` — local `useState` for email and password fields; `onSubmit` dispatches `signIn({ email, password })` thunk via `useAppDispatch`; read `status` from `useAppSelector` to disable button and show loading state; read `isAuthenticated` (navigation is handled by App.tsx conditional render)
- [x] T024 [US1] Build `UserProfilePage` stub (`UserProfilePage.tsx` + `UserProfilePage.module.css`) in `src/features/dashboard/UserProfilePage/` — renders welcome greeting "Welcome," + "Christina!" (read `user.firstName` from `useAppSelector(state => state.auth.user)`); renders top-right avatar with initials `user.initials` (background `var(--color-blue-60)`, border-radius 8px, shadow `var(--shadow-blue-btn)`)
- [x] T025 [US1] Create `src/App.tsx` with auth-gated conditional rendering — `const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated)`; return `isAuthenticated ? <UserProfilePage /> : <SignInPage />`; wrap in semantic `<div id="app">`

**Checkpoint**: US1 fully functional — sign-in with correct credentials shows User Profile page.

---

## Phase 4: User Story 2 - Failed Sign In (Priority: P2)

**Goal**: Wrong credentials or empty fields show an inline error message; the user
remains on the Sign In page. Typing clears the error.

**Independent Test**: Enter wrong credentials → error message appears. Enter empty email
or password → field validation message appears. Start typing → error clears.

### Implementation for User Story 2

- [x] T026 [US2] Add rejection handler and `clearAuthError` action to `src/store/authSlice.ts` — `signIn.rejected` sets `status: 'error'` and `errorMessage` from `action.payload`; `clearAuthError` resets `status: 'idle'` and `errorMessage: null`; thunk's `rejectWithValue` passes `"Invalid email or password."` when `authenticate()` returns null
- [x] T027 [US2] Display inline error message in `src/features/auth/SignInPage/SignInPage.tsx` — read `errorMessage` and `status` from `useAppSelector`; when `status === 'error'`, render a `<p role="alert">` with the error message below the input fields in the login card
- [x] T028 [US2] Add empty-field validation to `SignInPage` form submit handler in `src/features/auth/SignInPage/SignInPage.tsx` — before dispatching `signIn`, check both fields non-empty; pass field-specific `error` prop to `<Input>` components if blank; do not dispatch thunk if validation fails
- [x] T029 [US2] Dispatch `clearAuthError` on `onChange` of both email and password `<Input>` components in `src/features/auth/SignInPage/SignInPage.tsx`
- [x] T030 [P] [US2] Add error state styling to `src/components/ui/Input/Input.module.css` — when `error` prop is non-empty, apply red/danger border colour to input; render error message text below input in Manrope Regular 12px, red

**Checkpoint**: US1 + US2 both independently functional.

---

## Phase 5: User Story 3 - User Profile Dashboard (Priority: P3)

**Goal**: Authenticated user sees the full dashboard — sidebar, header with user menu,
welcome hero card, four stat cards, empty accounts panel with CTA, and footer.

**Independent Test**: Sign in → verify sidebar (active + inactive icons), top-right user
menu (initials avatar "CS", language "EN"), "Welcome, Christina!" hero, four stat cards
with zero values, "Add Metatrader Account" CTA, and footer are all visible.

### Implementation for User Story 3

- [x] T031 [P] [US3] Build `StatCard` component (`StatCard.tsx` + `StatCard.module.css`) in `src/components/ui/StatCard/` — implement `StatCardProps` from contracts; `large` variant: 370px wide, border `var(--color-modal-stroke)`, value in Manrope SemiBold 38px; `small` variant: ~225px wide, border `var(--color-dark-60)`, icon area 44×44px with `var(--color-dark-60-op70)` background, value in Manrope SemiBold 22px; label in Manrope Bold 12px, letter-spacing 1.2px, uppercase, `var(--color-text-60)`; unit suffix in smaller size and `var(--color-text-80)`
- [x] T032 [P] [US3] Build collapsed sidebar nav in `src/features/dashboard/UserProfilePage/UserProfilePage.tsx` — fixed left column, 72px wide, full height, background `var(--color-dark-80)`, shadow `var(--shadow-z10)`; CTM logo area 54×54px at top from `ASSET_CTM_LOGO_DASHBOARD`; nav menu vertically centred: active button (`var(--color-blue-90)`, radius 8px) with `ASSET_ICON_SQUARES_FOUR` image, inactive button (transparent, radius 24px) with strategy/graph icon placeholder
- [x] T033 [P] [US3] Build top header bar in `src/features/dashboard/UserProfilePage/UserProfilePage.tsx` — 1368px wide, 54px tall, background image strip from `ASSET_BG_DASHBOARD`; right-side user menu: container with `var(--color-dark-80)` bg, border `var(--color-dark-70)`, radius 8px, padding 10px; language selector (French flag `ASSET_FLAG_FR` + "EN" label + `<CaretDownIcon>`); vertical divider; initials avatar (32×32px, `var(--color-blue-60)` bg, radius 8px, shadow `var(--shadow-blue-btn)`, "CS" Manrope Medium 14px letter-spacing 0.56px) + `<CaretDownIcon>`
- [x] T034 [US3] Build welcome hero card section in `src/features/dashboard/UserProfilePage/UserProfilePage.tsx` — 580px tall full-width card, gradient from `var(--color-dark-80)` (20%) to `var(--color-dark-90)` (85%) bottom direction, radius 12px; decorative blur circle upper-left from `ASSET_BLUR_CIRCLE_LARGE`; candlestick chart `ASSET_BG_DASHBOARD` or decorative SVG bottom-right at 20% opacity; "Welcome," in Manrope Bold 28px + "Christina!" in Manrope Bold 46px at `left: 40px, top: 30px`; grid/list toggle top-right: container `var(--color-dark-80)` border `var(--color-dark-50)` radius 7px, active grid button (`var(--color-dark-70)`) with `ASSET_ICON_SQUARES_FOUR`, inactive list button with `ASSET_ICON_LIST`; internal `useState` for toggle (decorative, no content change)
- [x] T035 [US3] Build stats row using `StatCard` in `src/features/dashboard/UserProfilePage/UserProfilePage.tsx` — render 4 `<StatCard>` components with hardcoded values: `{ label:'TOTAL EQUITY', value:'0,00', unit:'€', variant:'large' }`, `{ label:'ACCOUNTS', value:'0', iconUrl:ASSET_ICON_WALLET, variant:'small' }`, `{ label:'OVERALL NET P/L', value:'0.0', unit:'%', iconUrl:ASSET_ICON_ARROWS_UP_DOWN, variant:'small' }`, `{ label:'OVERALL PROFIT', value:'0,00', unit:'€', iconUrl:ASSET_ICON_TREND_UP, variant:'small' }`
- [x] T036 [US3] Build empty accounts panel in `src/features/dashboard/UserProfilePage/UserProfilePage.tsx` — 1212px wide, 392px tall, background `var(--color-dark-90)`, border `var(--color-dark-70)`, radius 12px; decorative blur circle glow from `ASSET_BLUR_CIRCLE_MINI`; centred CTA: 58×58px button area (`var(--color-blue-90-op40)` bg, radius 12px) with `ASSET_ICON_ADD` image; label "Add Metatrader Account" Manrope SemiBold 18px `var(--color-text-80)` text-align center; CTA is decorative (onClick does nothing)
- [x] T037 [US3] Assemble full `UserProfilePage` in `src/features/dashboard/UserProfilePage/UserProfilePage.tsx` — compose sidebar (T032), header (T033), `<main>` with hero card (T034), stats row (T035), accounts panel (T036), and shared `<Footer>` component; read `user` from `useAppSelector(state => state.auth.user)` for personalised greeting and initials
- [x] T038 [US3] Apply Figma-accurate layout CSS in `src/features/dashboard/UserProfilePage/UserProfilePage.module.css` — 1440px reference layout: sidebar position, main content offset `left: 120px, top: 116px`, stats row absolute positioning within hero card, exact border-radii, padding, and colour tokens per data-model.md hardcoded values

**Checkpoint**: All three user stories independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Responsive layout, accessibility audit, lint gate, and final Figma validation.

- [x] T039 [P] Add responsive CSS media queries to `src/features/auth/SignInPage/SignInPage.module.css` — `@media (max-width: 1439px)` card becomes fluid width (90% max-width); `@media (max-width: 1023px)` card becomes near-full-width (95%); `@media (max-width: 767px)` out of scope (no breakage but not styled)
- [x] T040 [P] Add responsive CSS media queries to `src/features/dashboard/UserProfilePage/UserProfilePage.module.css` — `@media (max-width: 1439px)` fluid content width; `@media (max-width: 1023px)` stats cards switch to 2-column grid; `@media (max-width: 767px)` stats cards stack single column, accounts panel full-width
- [x] T041 [P] Add responsive media queries to shared component styles — `src/components/ui/StatCard/StatCard.module.css` (fluid width below 1024px), `src/components/ui/Input/Input.module.css` (full-width at small viewports), `src/components/ui/Button/Button.module.css` (min-width on mobile)
- [x] T042 [P] Audit accessible HTML semantics — verify: `<form>` on sign-in, every `<Input>` has associated `<label htmlFor>`, eye-toggle has `aria-label="Show password"` / `"Hide password"`, `<nav>` in sidebar, `<main>` in dashboard, `<section>` for hero card, all decorative `<img>` have `alt=""`, meaningful images have descriptive `alt` text, `<Footer>` in `<footer>` landmark
- [x] T043 Run ESLint across all src files (`npx eslint src/`) and fix all TypeScript/lint errors — zero errors required before done
- [x] T044 Validate against `specs/001-signin-profile-demo/quickstart.md` checklist — manually walk through all 13 test plan items; confirm pixel-accurate layout at 1440px and no content clipping at 768px

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Foundational — can start immediately after Phase 2
- **US2 (Phase 4)**: Depends on US1 (modifies authSlice + SignInPage built in US1)
- **US3 (Phase 5)**: Depends on US1 foundation (authSlice, UserProfilePage stub, StatCard) — can start in parallel with US2 after US1 is done
- **Polish (Phase 6)**: Depends on all user story phases complete

### User Story Dependencies

- **US1 (P1)**: Start after Foundational. No dependencies on US2 or US3.
- **US2 (P2)**: Start after US1. Modifies authSlice (T026) and SignInPage (T027–T030) built in US1.
- **US3 (P3)**: Start after US1. Expands UserProfilePage stub (T024) into full dashboard. Can run in parallel with US2 (different files).

### Within Each User Story

- mockAuth module (T013, T014) before authSlice (T015)
- authSlice (T015) before store registration (T016)
- Icon SVGs (T017, T018) before Input (T020)
- Input (T020) + Button (T019) before SignInPage (T022)
- SignInPage (T022) before wiring (T023)
- authSlice registered (T016) before App.tsx (T025)
- StatCard (T031) before stats row (T035)
- Hero card (T034) before stats row (T035) and accounts panel (T036)

### Parallel Opportunities

Within Phase 2: T006, T007, T008, T009, T011 all run in parallel (different files).
Within Phase 3: T013, T017, T018, T019, T021 all run in parallel.
US2 and US3 can run in parallel after US1 completes (entirely different files).
Within Phase 6: T039, T040, T041, T042 all run in parallel.

---

## Parallel Example: User Story 1

```bash
# Launch all independent US1 tasks together:
Task: "Define DemoUser interface in src/features/auth/mock/mockAuth.ts"      # T013
Task: "Create AuthState and authSlice in src/store/authSlice.ts"              # T015
Task: "Create EyeIcon.tsx and EyeOffIcon.tsx in src/components/ui/icons/"    # T017
Task: "Create CaretDownIcon.tsx in src/components/ui/icons/"                 # T018
Task: "Build Button component in src/components/ui/Button/"                  # T019
Task: "Build Footer component in src/components/ui/Footer/"                  # T021

# Then sequentially:
Task: "Implement authenticate() in mockAuth.ts"    # T014 (after T013)
Task: "Build Input component"                      # T020 (after T017)
Task: "Register authSlice in store/index.ts"       # T016 (after T015)
Task: "Build SignInPage layout"                    # T022 (after T019, T020, T021)
Task: "Wire SignInPage to Redux"                   # T023 (after T015, T022)
Task: "Build UserProfilePage stub"                 # T024 (after T016)
Task: "Create App.tsx"                             # T025 (after T015, T023, T024)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Sign in with `demo@ctm.com` / `Demo1234` → see "Welcome, Christina!"
5. Demo ready at this point

### Incremental Delivery

1. Setup + Foundational → project scaffolded, styles in place
2. US1 complete → working sign-in happy path (MVP)
3. US2 complete → full error handling, empty field validation
4. US3 complete → full dashboard page
5. Polish → responsive, a11y, lint clean

### Parallel Team Strategy

After Foundational completes:
- Developer A: US1 (mockAuth + authSlice + SignInPage)
- Developer B: UI primitives in parallel (Button, Input, StatCard, SVG icons)

After US1 completes:
- Developer A: US2 (error handling additions)
- Developer B: US3 (UserProfilePage full build)

---

## Notes

- `[P]` tasks = different files, no blocking dependencies — safe to run in parallel
- `[Story]` label maps each task to its user story for traceability
- US2 and US3 can proceed in parallel after US1 — entirely different files
- No tests in scope — omit test tasks
- Verify ESLint passes (zero errors) before marking T043 done
- Figma CDN URLs in `src/assets/figma.ts` expire ~7 days after 2026-04-07; see quickstart.md for refresh instructions
- All `<img>` loaded from Figma CDN should specify explicit `width`/`height` to prevent layout shift
