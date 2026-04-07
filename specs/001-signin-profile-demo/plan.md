# Implementation Plan: Sign In & User Profile Demo Pages

**Branch**: `001-signin-profile-demo` | **Date**: 2026-04-07 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-signin-profile-demo/spec.md`

## Summary

Build two pixel-accurate pages (Sign In and User Profile/Dashboard) implementing the
CTM Figma design. Authentication is simulated by an in-memory mock module with hardcoded
demo credentials. Page navigation uses conditional rendering driven by Redux auth state.
All Figma image assets are referenced via centralised CDN URL constants in
`src/assets/figma.ts`. The UI is responsive from 1440px (Figma baseline) down to 768px
using CSS Media Queries and CSS custom properties for design tokens.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), React 19
**Primary Dependencies**: React 19, Redux Toolkit, Vite 8, ESLint v9 flat config
**Storage**: In-memory only — no persistence beyond the current browser tab session
**Testing**: None (Vitest designated when added; no tests in scope for this feature)
**Target Platform**: Modern desktop browsers (Chrome, Firefox, Safari, Edge); responsive 768px–1440px+
**Project Type**: Single-page web application (SPA)
**Performance Goals**: Sign-in transition < 3 seconds; error feedback < 1 second; minimal bundle (no external CSS/icon libs)
**Constraints**: Zero external CSS dependencies; no external icon libraries; no routing library; no backend; pure CSS Modules
**Scale/Scope**: 2 pages, 1 demo user, all stat card values hardcoded to zero

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|---|---|---|
| I. Type Safety | ✅ PASS | TypeScript strict mode; typed RTK hooks (`useAppDispatch`, `useAppSelector`); no `any` |
| II. Performance-First | ✅ PASS | No external CSS frameworks, no icon libraries; Figma CDN for assets avoids bundling binaries; tree-shaking-safe imports |
| III. Pure CSS & Component Scoping | ✅ PASS | CSS Modules for all components; design tokens as CSS custom properties; custom SVG components for geometric icons |
| IV. Accessible HTML Semantics | ✅ PASS | `<form>`, `<label>`, `<input>`, `<button>` semantics on Sign In; `<nav>`, `<main>`, `<section>` on dashboard; eye-toggle as `<button>` with `aria-label` |
| V. Functional Architecture | ✅ PASS | Function components only; auth state in Redux; form/toggle state local via `useState`; no inline side effects; React Query not needed (no server calls) |

**Post-design re-check**: No violations found. `src/assets/figma.ts` is a plain TS
constant file — no tree-shaking concern. Responsive CSS uses media queries only (no JS
breakpoint logic).

## Project Structure

### Documentation (this feature)

```text
specs/001-signin-profile-demo/
├── plan.md              ← this file
├── research.md          ← Phase 0 decisions
├── data-model.md        ← entity definitions + state shape
├── quickstart.md        ← setup + validation steps
├── contracts/
│   └── ui-contracts.md  ← module/component prop interfaces
└── tasks.md             ← Phase 2 output (/speckit-tasks command)
```

### Source Code (repository root)

```text
src/
├── assets/
│   └── figma.ts                    # Centralised Figma CDN URL constants
├── components/
│   └── ui/
│       ├── Button/
│       │   ├── Button.tsx
│       │   └── Button.module.css
│       ├── Input/
│       │   ├── Input.tsx           # Email/password input with eye toggle
│       │   └── Input.module.css
│       ├── StatCard/
│       │   ├── StatCard.tsx        # Dashboard summary widget
│       │   └── StatCard.module.css
│       └── icons/
│           ├── EyeIcon.tsx         # Custom SVG
│           ├── EyeOffIcon.tsx      # Custom SVG
│           └── CaretDownIcon.tsx   # Custom SVG
├── features/
│   ├── auth/
│   │   ├── mock/
│   │   │   └── mockAuth.ts         # authenticate() + DEMO_USER constant
│   │   └── SignInPage/
│   │       ├── SignInPage.tsx
│   │       └── SignInPage.module.css
│   └── dashboard/
│       └── UserProfilePage/
│           ├── UserProfilePage.tsx
│           └── UserProfilePage.module.css
├── store/
│   ├── index.ts                    # configureStore
│   ├── hooks.ts                    # useAppDispatch, useAppSelector
│   └── authSlice.ts                # AuthState, signIn thunk, clearAuthError
├── styles/
│   ├── tokens.css                  # CSS custom properties (Figma design tokens)
│   ├── global.css                  # CSS reset + base styles
│   └── typography.css              # Manrope font-face + typography rules
├── App.tsx                         # Auth-gated conditional page rendering
├── main.tsx                        # React + Redux Provider mount
└── vite-env.d.ts
```

**Structure Decision**: Single SPA project. No backend directory needed (auth is mocked).
Feature code is co-located under `src/features/` (auth + dashboard) while reusable
primitives live under `src/components/ui/`. State management in `src/store/`. Styling
globals in `src/styles/`.

## Complexity Tracking

> No constitution violations — this table is included for completeness.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|---|---|---|
| Figma CDN URLs (time-limited) | User explicitly requested this approach; simplest for a demo | Downloading assets to `public/` would require manual extraction and adds binary files to git |
