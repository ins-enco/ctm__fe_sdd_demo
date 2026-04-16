# Tasks: Design System Standards

**Input**: Design documents from `/specs/002-design-system-standards/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: No new project setup needed — existing project structure is sufficient. This phase verifies readiness.

- [x] T001 Verify existing project builds cleanly by running `npm run build` and `npm run lint`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: No blocking prerequisites — the existing `src/styles/tokens.css` and `src/styles/typography.css` files are the foundation and will be modified directly in user story phases.

**Checkpoint**: Foundation ready — user story implementation can begin.

---

## Phase 3: User Story 1 - Color Tokens (Priority: P1) MVP

**Goal**: Complete the color token palette in `src/styles/tokens.css` so every Figma color is available as a CSS custom property.

**Independent Test**: Open DevTools, inspect any element using `var(--color-blue-40)` — it should resolve to `#43ABFF`.

### Implementation for User Story 1

- [x] T002 [US1] Add missing Blue color tokens (`--color-blue-80`, `--color-blue-40`, `--color-blue-20`) to src/styles/tokens.css
- [x] T003 [US1] Add Red color tokens (`--color-red-60`, `--color-red-20`) to src/styles/tokens.css
- [x] T004 [US1] Add Green color token (`--color-green-60`) to src/styles/tokens.css
- [x] T005 [US1] Add border token (`--color-border-subtle: #252531`) to src/styles/tokens.css
- [x] T006 [US1] Verify all 18+ color tokens are present and build succeeds via `npm run build`

**Checkpoint**: All Figma color tokens available as CSS custom properties.

---

## Phase 4: User Story 2 - Typography Standards (Priority: P1)

**Goal**: Add Inter font family and define the complete type scale so headings use Manrope and body/labels use Inter.

**Independent Test**: Inspect body text in DevTools — computed font-family should include `Inter`.

### Implementation for User Story 2

- [x] T007 [US2] Add Inter font import (Google Fonts) to src/styles/typography.css
- [x] T008 [US2] Add `--font-family-heading` and `--font-family-body` tokens to src/styles/tokens.css
- [x] T009 [US2] Add heading type scale tokens (`--font-size-42`) and line-height tokens to src/styles/tokens.css
- [x] T010 [US2] Update body font-family in src/styles/typography.css to use Inter via `var(--font-family-body)`
- [x] T011 [US2] Update src/styles/global.css body rule to use `var(--font-family-body)` for body text
- [x] T012 [US2] Verify fonts load correctly and build succeeds via `npm run build`

**Checkpoint**: Headings use Manrope, body text uses Inter. All typography tokens available.

---

## Phase 5: User Story 3 - Status Indicators (Priority: P2)

**Goal**: Define semantic status color tokens so all features display user connection statuses with consistent colors.

**Independent Test**: Use `var(--color-status-connected)` in any CSS Module — should resolve to green `#08BE68`.

### Implementation for User Story 3

- [x] T013 [US3] Add semantic status color tokens (`--color-status-connected`, `--color-status-verified`, `--color-status-pending`, `--color-status-inactive`) to src/styles/tokens.css

**Checkpoint**: Status tokens available. Any feature can reference status colors by semantic name.

---

## Phase 6: User Story 4 - Component Pattern Tokens (Priority: P2)

**Goal**: Define CSS custom properties for standard component patterns (modal, toast, side panel, dropdown, tooltip) so future components start from consistent foundations.

**Independent Test**: Use `var(--modal-bg)` in a CSS Module — should resolve to a dark background color.

### Implementation for User Story 4

- [x] T014 [P] [US4] Add modal component tokens (`--modal-bg`, `--modal-border`, `--modal-radius`, `--modal-overlay`) to src/styles/tokens.css
- [x] T015 [P] [US4] Add toast component tokens (`--toast-bg`, `--toast-radius`) to src/styles/tokens.css
- [x] T016 [P] [US4] Add side panel component tokens (`--sidepanel-bg`, `--sidepanel-width`) to src/styles/tokens.css
- [x] T017 [P] [US4] Add dropdown component tokens (`--dropdown-bg`, `--dropdown-border`, `--dropdown-radius`) to src/styles/tokens.css
- [x] T018 [P] [US4] Add tooltip component tokens (`--tooltip-bg`, `--tooltip-radius`) to src/styles/tokens.css

**Checkpoint**: All component pattern tokens available for future feature implementations.

---

## Phase 7: User Story 5 - Spec Author Reference (Priority: P3)

**Goal**: Ensure the spec and token files are self-documenting so future spec authors and developers can find tokens quickly.

**Independent Test**: A developer can locate any design token by searching `tokens.css` and finding it within 30 seconds.

### Implementation for User Story 5

- [x] T019 [US5] Add CSS comments organizing tokens by category (Text, Dark/BG, Blue/Brand, Red, Green, Status, Border, Component) in src/styles/tokens.css
- [x] T020 [US5] Verify the complete token file is well-organized and all sections are clearly labeled

**Checkpoint**: Token file is self-documenting reference for all developers and spec authors.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final validation across all stories

- [x] T021 Run `npm run build` to verify clean production build with zero errors
- [x] T022 Run `npm run lint` to verify zero ESLint errors
- [x] T023 Verify no visual regressions in existing pages (SignIn, UserProfile) by checking they still render correctly
- [x] T024 Run quickstart.md validation scenarios

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup — trivial pass-through
- **US1 Color Tokens (Phase 3)**: Can start after Phase 2
- **US2 Typography (Phase 4)**: Can start after Phase 2 (parallel with US1)
- **US3 Status Indicators (Phase 5)**: Depends on US1 (needs `--color-green-60`, `--color-blue-60`, `--color-red-60`)
- **US4 Component Tokens (Phase 6)**: Can start after Phase 2 (parallel with US1/US2)
- **US5 Documentation (Phase 7)**: Depends on US1-US4 (needs all tokens in place to organize)
- **Polish (Phase 8)**: Depends on all stories complete

### Parallel Opportunities

- **US1 + US2 + US4** can all run in parallel (different token categories, same file but different sections)
- **T014-T018** (component tokens) are all parallelizable
- **US3** should follow US1 (needs color tokens first)
- **US5** should be last story (needs all tokens to organize)

---

## Implementation Strategy

### MVP First (US1 Only)

1. T001 → T002-T006 → Validate: all Figma colors available
2. **STOP and VALIDATE**: Any color from Figma can be referenced by token name

### Incremental Delivery

1. US1 (Color) → All colors available
2. US2 (Typography) → Fonts and type scale complete
3. US3 (Status) → Semantic status tokens ready
4. US4 (Components) → Component pattern tokens ready
5. US5 (Docs) → Token file self-documenting
6. Polish → Full validation

---

## Notes

- All tasks modify `src/styles/tokens.css` or `src/styles/typography.css` — no new files needed
- Zero new runtime dependencies
- Constitution-compliant: pure CSS, no Tailwind, no CSS-in-JS
