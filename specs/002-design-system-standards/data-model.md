# Data Model: Design System Standards

This feature has no runtime data entities — it defines CSS custom properties (design tokens) only. The "entities" below describe the token taxonomy for documentation purposes.

## Color Token

| Attribute | Description |
|-----------|-------------|
| Category  | Group name: Text, Dark, Blue, Red, Green, Status |
| Name      | Token name following `--color-{category}-{level}` convention |
| Value     | Hex color value (e.g., `#0E80F6`) |
| Usage     | Semantic purpose (e.g., "Primary action backgrounds", "Error states") |

### Token Catalog

**Text**: `--color-text-100`, `--color-text-80`, `--color-text-60`  
**Dark/BG**: `--color-dark-90`, `--color-dark-80`, `--color-dark-70`, `--color-dark-60`, `--color-dark-50`  
**Blue/Brand**: `--color-blue-90`, `--color-blue-80`, `--color-blue-60`, `--color-blue-40`, `--color-blue-20`  
**Red**: `--color-red-60`, `--color-red-20`  
**Green**: `--color-green-60`  
**Status (semantic)**: `--color-status-connected`, `--color-status-verified`, `--color-status-pending`, `--color-status-inactive`  
**Border**: `--color-border-subtle`

## Typography Rule

| Attribute    | Description |
|--------------|-------------|
| Role         | Heading level or body variant |
| Font Family  | Manrope (headings) or Inter (body/labels) |
| Weight       | 400 (Regular), 600 (Semi Bold), or 700 (Bold) |
| Size Token   | CSS custom property reference (e.g., `--font-size-42`) |
| Line Height  | Unitless ratio |

## User Status

| Status     | Definition                              | Color Token                  |
|------------|-----------------------------------------|------------------------------|
| Connected  | Has connected account                   | `--color-status-connected`   |
| Verified   | Signed up and verified                  | `--color-status-verified`    |
| Pending    | Connected to strategy, awaiting full    | `--color-status-pending`     |
| Inactive   | Was connected but disconnected/lapsed   | `--color-status-inactive`    |

## Component Pattern

| Pattern     | Purpose                                    | Key Tokens |
|-------------|--------------------------------------------|----|
| Modal       | Blocking confirmation/dialog overlays       | `--modal-bg`, `--modal-border`, `--modal-radius`, `--modal-overlay` |
| Toast       | Transient success/error notifications       | `--toast-bg`, `--toast-radius` |
| Side Panel  | Contextual detail views (slide from right)  | `--sidepanel-bg`, `--sidepanel-width` |
| Dropdown    | Selection menus and option lists            | `--dropdown-bg`, `--dropdown-border`, `--dropdown-radius` |
| Tooltip     | Hover info for icons/labels                 | `--tooltip-bg`, `--tooltip-radius` |
