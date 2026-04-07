<!--
## Sync Impact Report

**Version change**: [unversioned template] → 1.0.0
**Type of bump**: MINOR — initial population of all placeholder tokens; first concrete governance document.

### Modified Principles
- [PRINCIPLE_1_NAME] → I. Type Safety
- [PRINCIPLE_2_NAME] → II. Performance-First
- [PRINCIPLE_3_NAME] → III. Pure CSS & Component Scoping
- [PRINCIPLE_4_NAME] → IV. Accessible HTML Semantics
- [PRINCIPLE_5_NAME] → V. Functional Architecture

### Added Sections
- Tech Stack & Conventions (replaces [SECTION_2_NAME])
- Development Workflow (replaces [SECTION_3_NAME])

### Removed Sections
- None

### Templates Requiring Updates
- `.specify/templates/plan-template.md` ✅ — Constitution Check section already present; no structural changes required. Tech Context fields (Language/Version, Primary Dependencies, Testing, Target Platform, Project Type, Performance Goals, Constraints) align with this project.
- `.specify/templates/spec-template.md` ✅ — No constitution-driven mandatory sections missing.
- `.specify/templates/tasks-template.md` ✅ — Path Conventions section covers frontend SPA layout; no new principle-driven task types required.

### Deferred Items
- None — all placeholders resolved.
-->

# ctm__fe_demo Constitution

## Core Principles

### I. Type Safety (NON-NEGOTIABLE)

All code MUST be written in TypeScript strict mode with zero `any` types. Every Redux
interaction MUST use project-typed hooks (`useAppDispatch`, `useAppSelector`) — raw
`useDispatch` and `useSelector` are forbidden. All component props, store slices, and
API response shapes MUST carry explicit types.

**Rationale**: Strict typing is the primary defence against runtime errors in a
single-page app that has no backend validation layer. Typed Redux hooks prevent
accidental state shape mismatches as the store evolves.

### II. Performance-First

Bundle size MUST be minimised at every decision point. External runtime dependencies
(CSS frameworks, icon libraries, UI kits) MUST NOT be introduced — implement the
minimum required in-house instead. Tree-shaking MUST remain effective: avoid wildcard
re-exports and barrel files that defeat Vite's static analysis. New dependencies
require explicit justification referencing bundle-size impact.

**Rationale**: The project targets a lean starter baseline. Every kilobyte added now
compounds across all features built on top of it.

### III. Pure CSS & Component Scoping

UI styling MUST use plain CSS only. No utility-class frameworks (Tailwind, UnoCSS) and
no CSS-in-JS are permitted. Each component MUST scope its styles via a co-located CSS
Module (`ComponentName.module.css`). Global styles (resets, design tokens, typography)
are allowed only in explicitly designated global stylesheets. Icons MUST be implemented
as custom SVG React components — no external icon libraries (Lucide, FontAwesome, etc.).

**Rationale**: Eliminating CSS abstractions keeps the bundle minimal, makes styles
predictable, and avoids leaking third-party design decisions into the project.

### IV. Accessible HTML Semantics

All UI MUST use semantically correct HTML elements (`<button>` for actions, `<nav>`,
`<main>`, `<section>`, landmark roles). Interactive elements MUST be keyboard-operable.
Meaningful images MUST carry `alt` text; decorative images MUST use `alt=""`. ARIA
attributes MUST only supplement — never replace — native semantic HTML.

**Rationale**: Accessibility built into the foundation is cheaper than retrofitting.
Semantic HTML also improves SEO and assistive-technology compatibility without any
runtime cost.

### V. Functional Architecture

All React components MUST be function components; class components are forbidden.
State MUST be managed at the appropriate layer: component-local state via `useState`/`useReducer`,
cross-cutting global state via Redux Toolkit, and server/async state via React Query.
Side effects MUST be encapsulated in custom hooks or thunks — never inline in render.

**Rationale**: Functional components + hooks are the idiomatic React 19 model. Keeping
state management layered (local → global → server) prevents over-reliance on the global
store and keeps components independently testable.

## Tech Stack & Conventions

**Runtime**: React 19, TypeScript (strict mode), Vite 8
**Global State**: Redux Toolkit — typed hooks REQUIRED (`useAppDispatch`, `useAppSelector`)
**Server State**: React Query — all data fetching MUST go through React Query; no raw
`fetch` calls in components
**Linting**: ESLint v9 flat config — no lint errors permitted on merge
**Styling**: CSS Modules (`*.module.css`) — one module file per component
**Icons**: Custom SVG React components in `src/components/ui/icons/`

**Project structure**:

```
src/
├── components/
│   └── ui/          # Reusable, presentational UI components
├── store/           # Redux slices, typed hooks, store configuration
└── ...              # Feature modules as needed
```

**Path alias**: `@/` resolves to `src/` — use in all internal imports.

**Routing**: None — single-page app; no routing library is in scope until explicitly
added.

**Testing**: No test suite yet. Vitest is the designated framework when tests are added;
do not introduce Jest or other test runners.

## Development Workflow

- All code changes MUST pass ESLint with zero errors before merge.
- New components MUST include a co-located `*.module.css` file (even if initially empty)
  to establish the scoping boundary from the start.
- Custom SVG icon components MUST be placed under `src/components/ui/icons/` and
  exported with a consistent naming convention (`<IconName />`, PascalCase).
- Redux slices MUST be placed under `src/store/` and export typed hooks alongside the
  slice itself.
- Performance regressions in bundle size MUST be flagged in code review with a
  before/after size comparison.

## Governance

This constitution supersedes all other practices and implicit conventions in the project.
Any amendment MUST:

1. Increment the version according to semantic versioning (MAJOR/MINOR/PATCH as defined
   below).
2. Update `LAST_AMENDED_DATE` to the amendment date.
3. Propagate changes to dependent templates (plan, spec, tasks) in the same commit.
4. Be documented in the Sync Impact Report comment at the top of this file.

**Versioning policy**:
- **MAJOR**: Removal or redefinition of an existing principle that breaks prior
  practice (e.g., replacing CSS Modules with a different scoping strategy).
- **MINOR**: Addition of a new principle, section, or materially expanded guidance.
- **PATCH**: Clarifications, wording corrections, or non-semantic refinements.

All implementation plans and specs MUST include a Constitution Check gate verifying
compliance with the five Core Principles before work begins. Complexity violations MUST
be justified in the plan's Complexity Tracking table.

**Version**: 1.0.0 | **Ratified**: 2026-04-07 | **Last Amended**: 2026-04-07
