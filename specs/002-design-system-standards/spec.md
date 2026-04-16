# Feature Specification: Design System Standards & Reference Guide

**Feature Branch**: `002-design-system-standards`  
**Created**: 2026-04-16  
**Status**: Draft  
**Input**: User description: "Establish design system standards and rules based on CTM Dashboard Figma Assets page, defining color palette, typography, component patterns, responsive breakpoints, and status definitions for use as reference across all future feature specifications."  
**Figma Source**: [CTM Dashboard Changes Final — Assets / Color](https://www.figma.com/design/3Zf82RMZ2giL3FjMKGM7uO/CTM-Dashboard-Changes-Final?node-id=372-9642&m=dev)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Developer References Color Tokens (Priority: P1)

A developer building a new feature opens the design system reference to find the exact color token name and hex value for a UI element. They locate the correct token (e.g., "Blue-60 Brand" for primary actions) and apply it consistently, avoiding hardcoded or guessed color values.

**Why this priority**: Color consistency is the most visible and frequently needed design standard — every feature touches color. Mismatched colors immediately degrade visual quality and brand cohesion.

**Independent Test**: Can be fully tested by asking a developer to look up a specific color (e.g., "What color should a primary button use?") and verifying they find the correct token and hex value within 30 seconds.

**Acceptance Scenarios**:

1. **Given** a developer needs a primary action color, **When** they consult the design system reference, **Then** they find "Blue-60 (Brand): #0E80F6" listed under the Blue color group.
2. **Given** a developer needs a background color for a card, **When** they consult the reference, **Then** they find "Dark-80: #121526" listed under the Dark/Background group.
3. **Given** a developer needs an error state color, **When** they consult the reference, **Then** they find "Red-60: #E4382B" listed under the Status/Accent group.

---

### User Story 2 - Developer Applies Typography Standards (Priority: P1)

A developer creating a page heading or body text consults the design system reference to determine the correct font family, weight, and size. They apply the standard typography rules so all text across the application has a uniform look and feel.

**Why this priority**: Typography is the second most impactful visual standard. Inconsistent fonts, sizes, or weights create a disjointed experience and undermine professionalism.

**Independent Test**: Can be fully tested by asking a developer to style a page title and a paragraph of body text, then verifying the fonts, sizes, and weights match the reference.

**Acceptance Scenarios**:

1. **Given** a developer needs to style a page heading, **When** they consult the reference, **Then** they find that H1 headings use Manrope Bold at 42px with line-height 1.1.
2. **Given** a developer needs to style body/label text, **When** they consult the reference, **Then** they find that body text uses Inter Regular (16px) and small labels use Inter Regular (12px).
3. **Given** a developer needs to style a semi-bold label, **When** they consult the reference, **Then** they find that emphasis labels use Inter Semi Bold (16px).

---

### User Story 3 - Developer Uses Correct Status Indicators (Priority: P2)

A developer implementing a user/account list needs to display connection statuses. They consult the design system reference to find the defined statuses and their meanings, ensuring consistent terminology and visual treatment across all features that display user states.

**Why this priority**: Status consistency prevents user confusion. If one page says "Active" and another says "Connected" for the same state, users lose trust in the platform.

**Independent Test**: Can be fully tested by asking a developer to list all valid user statuses and their definitions, then verifying they match the reference exactly.

**Acceptance Scenarios**:

1. **Given** a developer needs to display a user who has linked their trading account, **When** they consult the reference, **Then** they find the status "Connected" defined as "has connected account."
2. **Given** a developer needs to display a user who completed sign-up, **When** they consult the reference, **Then** they find the status "Verified" defined as "Signed up and verified."
3. **Given** a developer needs to display a user whose connection lapsed, **When** they consult the reference, **Then** they find the status "Inactive" defined as "Was connected but disconnected/lapsed."

---

### User Story 4 - Developer Applies Component Patterns (Priority: P2)

A developer building a new feature needs to use standard UI components (modals, dropdowns, toasts, tooltips, side panels). They consult the design system reference to understand the defined component types and their intended usage, ensuring consistent interaction patterns across the application.

**Why this priority**: Reusing standard component patterns ensures predictable user interactions and reduces development time.

**Independent Test**: Can be fully tested by asking a developer which component to use for a specific interaction (e.g., "How should I show a confirmation dialog?") and verifying they select the correct pattern.

**Acceptance Scenarios**:

1. **Given** a developer needs to show a confirmation dialog, **When** they consult the reference, **Then** they find "Modal" listed as the component for blocking confirmations.
2. **Given** a developer needs to show a brief success message, **When** they consult the reference, **Then** they find "Toast" listed as the component for transient notifications.
3. **Given** a developer needs to show supplementary content without leaving the page, **When** they consult the reference, **Then** they find "Side Panel" listed as the component for contextual detail views.

---

### User Story 5 - Spec Author References Design Standards (Priority: P3)

A specification author writing a new feature spec needs to reference design constraints (available colors, typography, component types). They consult this reference to ensure their spec aligns with the established design system rather than inventing new patterns.

**Why this priority**: Catching design inconsistencies at the spec level is far cheaper than catching them during development or QA.

**Independent Test**: Can be fully tested by reviewing a newly written spec and verifying all color, typography, and component references align with this design system document.

**Acceptance Scenarios**:

1. **Given** a spec author describes a "blue primary button," **When** they reference the design system, **Then** they confirm the color is Blue-60 (Brand) #0E80F6.
2. **Given** a spec author describes heading styles, **When** they reference the design system, **Then** they confirm the heading uses Manrope Bold.

---

### Edge Cases

- What happens when a new color is needed that doesn't exist in the palette? The developer should flag it for design review rather than introducing an ad-hoc color.
- What happens when a component pattern doesn't match any defined type (modal, toast, dropdown, tooltip, side panel)? The developer should consult the design team before creating a new pattern.
- What happens when a status value is needed beyond the four defined statuses? A new status must be formally defined with the product team and added to this reference before use.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The design system reference MUST define all approved color tokens organized by category (Text, Dark/Background, Blue/Brand, Status/Accent) with token names and hex values.
- **FR-002**: The color palette MUST include the following tokens:
  - **Text colors**: Text-100 (#E4F1FE), Text-80 (#A9B9CD), Text-60 (#6E809B)
  - **Dark/Background colors**: Dark-90 (#0A0A15), Dark-80 (#121526), Dark-70 (#1A1D33), Dark-60 (#202541), Dark-50 (#252531)
  - **Blue/Brand colors**: Blue-90 (#0F2C6C), Blue-80 (#0E4BAC), Blue-60/Brand (#0E80F6), Blue-40 (#43ABFF), Blue-20 (#B9E0FF)
  - **Status/Accent colors**: Red-60 (#E4382B), Red-20 (#F0817A), Green-60 (#08BE68)
- **FR-003**: The design system reference MUST define typography standards including font families, weights, and sizes for headings and body text:
  - **Headings**: Manrope Bold, 42px, line-height 1.1
  - **Body/Labels**: Inter Regular (12px, 16px) and Inter Semi Bold (16px)
- **FR-004**: The design system reference MUST define the four user connection statuses and their meanings:
  - **Connected**: Has connected account
  - **Verified**: Signed up and verified
  - **Pending**: Connected to strategy (awaiting full connection)
  - **Inactive**: Was connected but disconnected/lapsed
- **FR-005**: The design system reference MUST enumerate the standard UI component patterns available: Modals, Dropdowns, Toasts, Tooltips, and Side Panels, with brief usage guidance for each.
- **FR-006**: The design system reference MUST document responsive behavior expectations as defined in the Figma responsive frame.
- **FR-007**: The design system reference MUST define background treatment standards including the use of decorative blur circle elements (60px and 90px radius variants, full and half variants for modals).
- **FR-008**: The design system reference MUST be structured so that future feature specifications can reference specific tokens and patterns by name (e.g., "Use Blue-60 for primary actions" or "Display status as per the Connected/Verified/Pending/Inactive definitions").

### Key Entities

- **Color Token**: A named color with a category, token name, and hex value (e.g., category: "Blue", name: "Blue-60 (Brand)", hex: "#0E80F6")
- **Typography Rule**: A text style definition with font family, weight, size, and line-height (e.g., "H1: Manrope Bold 42px / 1.1")
- **User Status**: A named state with a label and human-readable definition (e.g., label: "Connected", definition: "Has connected account")
- **Component Pattern**: A named UI pattern with type and usage guidance (e.g., type: "Toast", usage: "Transient success/error notifications")

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of color values used in future feature implementations match a token defined in this reference (zero ad-hoc hex values)
- **SC-002**: 100% of future feature specifications reference color tokens by name rather than by hex value
- **SC-003**: All heading and body text across the application uses only the font families defined in this reference (Manrope for headings, Inter for body)
- **SC-004**: All user status displays across the application use only the four defined statuses (Connected, Verified, Pending, Inactive) with consistent terminology
- **SC-005**: Developers can locate any design token (color, font, component type) in the reference within 30 seconds
- **SC-006**: New feature specifications achieve 100% alignment with design system standards on first review (no design-system-related revision requests)

## Assumptions

- The Figma file "CTM Dashboard Changes Final" is the single source of truth for design decisions
- The color palette extracted from the Assets page (node 372:9642) represents the complete set of approved colors — additional colors require design team approval
- The dark theme is the primary (and currently only) theme for the CTM Dashboard application
- Typography beyond H1 (H2, H3, etc.) follows the same Manrope family with proportionally smaller sizes — exact values to be confirmed when Typography frame becomes accessible
- The responsive breakpoints defined in the Figma Responsive frame follow standard web breakpoints (mobile, tablet, desktop) — exact pixel values to be confirmed
- Component visual specifications (exact dimensions, padding, border-radius for modals, toasts, etc.) will be detailed when individual component frames are accessible via the Figma MCP server
- Status definitions apply to user/account connection states specifically within the copy trading context
