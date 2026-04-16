# UI Contracts: Sign In & User Profile Demo Pages

**Branch**: `001-signin-profile-demo` | **Phase**: 1 | **Date**: 2026-04-07

This document defines the public interfaces for key modules and components. These
contracts govern how components interact — changes to a contract require updating all
consumers.

---

## 1. Mock Auth Module

**File**: `src/features/auth/mock/mockAuth.ts`

```typescript
/**
 * Authenticates a user against the hardcoded demo credentials.
 * Returns the DemoUser on success, or null on failure.
 * Uses a Promise signature to mirror a real auth API contract.
 */
export async function authenticate(
  email: string,
  password: string
): Promise<DemoUser | null>

/**
 * The single hardcoded demo user (read-only reference).
 * Exposed for display purposes only — never expose the password.
 */
export const DEMO_USER: Readonly<DemoUser>
```

**Guarantee**: `authenticate` NEVER throws. It resolves to `null` for any invalid input.

---

## 2. Redux Auth Slice Actions

**File**: `src/store/authSlice.ts`

```typescript
// Async thunk — dispatched by SignInPage on form submit
export const signIn: AsyncThunk<
  DemoUser,           // fulfilled payload
  { email: string; password: string },  // argument
  { rejectValue: string }               // rejection payload (error message)
>

// Synchronous action — dispatched to clear error when user begins typing
export const clearAuthError: ActionCreator<void>
```

**State selectors** (used via `useAppSelector`):
```typescript
// Select whether user is authenticated
(state: RootState) => state.auth.isAuthenticated  // boolean

// Select the authenticated user (null if not authenticated)
(state: RootState) => state.auth.user  // DemoUser | null

// Select current auth operation status
(state: RootState) => state.auth.status  // 'idle' | 'loading' | 'error'

// Select error message (null when no error)
(state: RootState) => state.auth.errorMessage  // string | null
```

---

## 3. Component Prop Contracts

### `<Input />` — `src/components/ui/Input/Input.tsx`

```typescript
interface InputProps {
  id: string;
  label: string;
  type: 'text' | 'email' | 'password';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;         // Inline error message (shown below input)
  autoComplete?: string;
}
```

**Behaviour**:
- When `type="password"`, renders an eye-toggle button to switch between `password`
  and `text` input type. Toggle state is internal (`useState`).
- When `error` is non-empty, applies error styling to the input border.

---

### `<Button />` — `src/components/ui/Button/Button.tsx`

```typescript
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?: 'primary';    // Only 'primary' (blue gradient) in v1
  className?: string;
}
```

---

### `<StatCard />` — `src/components/ui/StatCard/StatCard.tsx`

```typescript
interface StatCardProps {
  label: string;       // Uppercase label text
  value: string;       // Formatted numeric string
  unit?: string;       // Optional suffix (€, %)
  iconUrl?: string;    // Optional CDN image URL for icon
  variant?: 'large' | 'small';  // 'large' = total equity card, 'small' = others
}
```

---

### `<SignInPage />` — `src/features/auth/SignInPage/SignInPage.tsx`

```typescript
// No external props — reads/dispatches auth state via Redux
interface SignInPageProps {}
```

---

### `<UserProfilePage />` — `src/features/dashboard/UserProfilePage/UserProfilePage.tsx`

```typescript
// No external props — reads user from Redux auth state
interface UserProfilePageProps {}
```

---

## 4. Page Navigation Contract

**No router**. `App.tsx` renders the active page based on Redux state:

```typescript
// Pseudocode (conditional rendering)
const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated)
return isAuthenticated ? <UserProfilePage /> : <SignInPage />
```

**Guarantee**: `<UserProfilePage>` is NEVER rendered when `isAuthenticated` is `false`.

---

## 5. Asset Registry Contract

**File**: `src/assets/figma.ts`

All entries are `string` constants (CDN URLs).

```typescript
export const ASSET_CTM_LOGO: string
export const ASSET_BG_SIGNIN: string
export const ASSET_BLUR_CIRCLE_MINI: string
export const ASSET_EYE_ICON: string
export const ASSET_BG_DASHBOARD: string
export const ASSET_CTM_LOGO_DASHBOARD: string
export const ASSET_BLUR_CIRCLE_LARGE: string
export const ASSET_FLAG_FR: string
export const ASSET_ICON_WALLET: string
export const ASSET_ICON_ARROWS_UP_DOWN: string
export const ASSET_ICON_TREND_UP: string
export const ASSET_ICON_SQUARES_FOUR: string
export const ASSET_ICON_LIST: string
export const ASSET_ICON_ADD: string
export const ASSET_ICON_CARET_DOWN: string
```

**⚠️ Expiry**: URLs expire ~7 days after generation. Update this file using Figma MCP
if assets fail to load.
