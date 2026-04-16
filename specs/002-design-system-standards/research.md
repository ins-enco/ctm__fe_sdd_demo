# Research: Design System Standards

## R1: Missing Color Tokens

**Decision**: Add the following tokens missing from `src/styles/tokens.css` that exist in the Figma Assets page:
- `--color-blue-80: #0E4BAC`
- `--color-blue-40: #43ABFF`
- `--color-blue-20: #B9E0FF`
- `--color-red-60: #E4382B`
- `--color-red-20: #F0817A`
- `--color-green-60: #08BE68`

**Rationale**: The current tokens.css has 12 color tokens but is missing 6 that appear in the Figma color palette. All 18 tokens must be present so future features can reference any color without introducing ad-hoc hex values.

**Alternatives considered**: Creating a separate `colors.css` file — rejected because the existing `tokens.css` already contains color tokens and splitting would fragment the single source of truth.

## R2: Inter Font for Body Text

**Decision**: Add Inter font import to `typography.css` alongside Manrope. Define body/label text to use Inter as per Figma design.

**Rationale**: Figma Assets page shows two font families: Manrope (Bold) for headings and Inter (Regular/Semi Bold) for body text and labels. The current codebase only imports Manrope and uses it for everything. Adding Inter aligns with the Figma design intent.

**Alternatives considered**: 
- Using only Manrope for everything — rejected because Figma explicitly specifies Inter for body/label text, and the two-family approach creates clearer visual hierarchy.
- Self-hosting fonts — rejected because Google Fonts CDN is already used for Manrope; consistency is simpler.

## R3: Status Color Mappings

**Decision**: Create semantic status tokens that map to existing color tokens:
- `--color-status-connected: var(--color-green-60)` → Green
- `--color-status-verified: var(--color-blue-60)` → Brand blue
- `--color-status-pending: var(--color-text-60)` → Muted text
- `--color-status-inactive: var(--color-red-60)` → Red

**Rationale**: Status colors should be semantic aliases rather than direct hex values. This allows changing the underlying color without updating every component that uses it.

**Alternatives considered**: Using hex values directly for statuses — rejected because semantic tokens are more maintainable and self-documenting.

## R4: Component Token Patterns

**Decision**: Add CSS custom properties for common component patterns (modal, toast, side panel, dropdown, tooltip) covering background, border, border-radius, and overlay opacity. These are foundational tokens that component CSS Modules will reference.

**Rationale**: Pre-defining component tokens ensures consistency when multiple developers build modal, toast, or side panel components in different features.

**Alternatives considered**: Defining component styles only when components are built — rejected because the goal of this feature is to establish the complete token system upfront.

## R5: Dark-50 Border Token Discrepancy

**Decision**: The existing `--color-dark-50` is `#292e52`. The Figma style metadata shows `Dark/50: #252531`. The Figma screenshot label text shows `#242947`. Keep the existing value `#292e52` and add `--color-border-subtle: #252531` as a separate border token.

**Rationale**: The Figma file uses `#252531` specifically for border colors (border-[#252531] appears in multiple component borders), while `#292e52` appears as a background fill. These serve different purposes and should be separate tokens.

**Alternatives considered**: Overwriting `--color-dark-50` — rejected because existing components may depend on the current value.
