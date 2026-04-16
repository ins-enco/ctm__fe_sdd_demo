# Implementation Plan: Design System Standards

**Branch**: `002-design-system-standards` | **Date**: 2026-04-16 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/002-design-system-standards/spec.md`

## Summary

Extend the existing CSS design token system (`src/styles/tokens.css`) to include all color tokens from the Figma Assets page, add the Inter font family for body/label text, define status color mappings, and create reusable CSS custom properties for component patterns (modals, toasts, dropdowns, tooltips, side panels). This establishes a complete, Figma-aligned design system reference that all future features will consume.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode)  
**Primary Dependencies**: React 19, Redux Toolkit, React Query, Vite 8  
**Storage**: N/A  
**Testing**: Vitest (not yet configured — no tests required for this feature)  
**Target Platform**: Web (SPA, modern browsers)  
**Project Type**: Web application (SPA)  
**Performance Goals**: Zero additional runtime dependencies; CSS custom properties only  
**Constraints**: Pure CSS only (CSS Modules + global stylesheets), no Tailwind, no CSS-in-JS, no external icon libraries per constitution  
**Scale/Scope**: ~3 CSS files modified/created, 0 new runtime dependencies

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Type Safety | PASS | No TypeScript changes required — this feature is CSS-only tokens |
| II. Performance-First | PASS | Zero new dependencies; CSS custom properties add negligible bytes |
| III. Pure CSS & Component Scoping | PASS | All tokens in global stylesheets (`tokens.css`), component styles via CSS Modules |
| IV. Accessible HTML Semantics | PASS | No HTML changes — token definitions only |
| V. Functional Architecture | PASS | No component logic changes |

No violations. Complexity Tracking not needed.

## Project Structure

### Documentation (this feature)

```text
specs/002-design-system-standards/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (from /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── styles/
│   ├── tokens.css         # MODIFY: Add missing color tokens, status tokens, component tokens
│   ├── typography.css     # MODIFY: Add Inter font import, heading/body type scale
│   └── global.css         # VERIFY: Already imports tokens.css
├── components/
│   └── ui/                # Existing — no changes needed for token work
├── features/              # Existing — will consume new tokens in future features
├── store/                 # Existing — no changes
└── main.tsx               # Existing — no changes
```

**Structure Decision**: Single project (existing SPA). All design token changes go into `src/styles/` global stylesheets. No new directories needed.
