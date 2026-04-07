# Quickstart: Sign In & User Profile Demo Pages

**Branch**: `001-signin-profile-demo` | **Date**: 2026-04-07

## Prerequisites

- Node.js ≥ 20
- npm ≥ 10
- A Figma account with access to file `3Zf82RMZ2giL3FjMKGM7uO` (for asset URL refresh)

## Setup

```bash
# 1. Install dependencies (from repo root)
npm install

# 2. Start dev server
npm run dev
```

The app starts at `http://localhost:5173` (Vite default).

## Demo Credentials

| Field    | Value           |
|----------|-----------------|
| Email    | `demo@ctm.com`  |
| Password | `Demo1234`      |

Enter these on the Sign In page to access the User Profile dashboard.

## Validating the Implementation

### Sign In Flow (US1 + US2)

1. Open `http://localhost:5173` — Sign In page MUST be visible.
2. Enter `demo@ctm.com` / `Demo1234` → click "Sign in" → User Profile page MUST appear.
3. Refresh the browser tab → dashboard MUST remain (in-memory session preserved).
4. Enter wrong credentials → an inline error message MUST appear within 1 second.
5. Start typing after the error → error message MUST clear immediately.
6. Submit empty form → field validation messages MUST appear before auth is attempted.

### User Profile Dashboard (US3)

1. After sign in, verify:
   - Welcome greeting shows "Welcome, Christina!"
   - Four stat cards visible: Total Equity (€0,00), Accounts (0), Net P/L (0.0%), Overall Profit (€0,00)
   - "Add Metatrader Account" CTA visible in the empty accounts panel
   - User initials "CS" appear in the top-right avatar

### Auth Guard

1. Navigate directly to the app after clearing sessionStorage or opening a new tab
   → Sign In page MUST be shown (no dashboard accessible without auth).

### Responsive Check

1. Set browser viewport to 768px wide
   → No content clipped; layout adapts; no horizontal scroll bar.
2. Set viewport to 1440px wide
   → Layout matches Figma reference designs pixel-accurately.

## Refreshing Expired Figma Asset URLs

If images fail to load (403/expired CDN URLs):

1. Open Claude Code with Figma MCP enabled.
2. Run `get_design_context` for the two nodes:
   - Sign In: `fileKey=3Zf82RMZ2giL3FjMKGM7uO`, `nodeId=3209:17562`
   - Dashboard: `fileKey=3Zf82RMZ2giL3FjMKGM7uO`, `nodeId=3209:19163`
3. Copy the new asset URLs from the response.
4. Update the constants in `src/assets/figma.ts`.
5. Restart the dev server (`npm run dev`).

## Project Structure Reference

```
src/
├── assets/
│   └── figma.ts                    # Figma CDN asset URL constants (update if expired)
├── components/
│   └── ui/
│       ├── Button/
│       │   ├── Button.tsx
│       │   └── Button.module.css
│       ├── Input/
│       │   ├── Input.tsx
│       │   └── Input.module.css
│       ├── StatCard/
│       │   ├── StatCard.tsx
│       │   └── StatCard.module.css
│       └── icons/
│           ├── EyeIcon.tsx
│           ├── EyeOffIcon.tsx
│           └── CaretDownIcon.tsx
├── features/
│   ├── auth/
│   │   ├── mock/
│   │   │   └── mockAuth.ts         # In-memory demo credentials
│   │   └── SignInPage/
│   │       ├── SignInPage.tsx
│   │       └── SignInPage.module.css
│   └── dashboard/
│       └── UserProfilePage/
│           ├── UserProfilePage.tsx
│           └── UserProfilePage.module.css
├── store/
│   ├── index.ts                    # Redux store configuration
│   ├── hooks.ts                    # useAppDispatch, useAppSelector
│   └── authSlice.ts                # Auth state + signIn thunk
├── styles/
│   ├── tokens.css                  # CSS custom properties from Figma tokens
│   ├── global.css                  # Reset + global styles
│   └── typography.css              # Manrope font import + utility classes
└── App.tsx                         # Conditional page routing (auth guard)
```
