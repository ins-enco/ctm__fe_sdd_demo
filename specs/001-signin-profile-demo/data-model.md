# Data Model: Sign In & User Profile Demo Pages

**Branch**: `001-signin-profile-demo` | **Phase**: 1 | **Date**: 2026-04-07

## Entities

---

### DemoUser

Represents the single hardcoded demo identity. Defined in
`src/features/auth/mock/mockAuth.ts`.

```typescript
interface DemoUser {
  email: string;       // "demo@ctm.com"
  firstName: string;   // "Christina"
  lastName: string;    // "Sommer"
  initials: string;    // "CS" (derived: first char of first + last name)
}
```

**Constraints**:
- `email` MUST be a non-empty string in valid email format (used for form validation).
- `initials` MUST be exactly 2 uppercase characters.
- `password` is NOT stored on the entity — it is only checked at authentication time
  and never exposed outside the mock auth module.

**Validation rules** (applied in mock auth, not on the entity itself):
- Email field: non-empty, matches basic email pattern.
- Password field: non-empty.
- Credential match: both email AND password must match the hardcoded values exactly
  (case-sensitive).

---

### AuthState

The Redux slice state shape for the authentication domain. Defined in
`src/store/authSlice.ts`.

```typescript
interface AuthState {
  isAuthenticated: boolean;
  user: DemoUser | null;
  status: 'idle' | 'loading' | 'error';
  errorMessage: string | null;
}
```

**Initial state**:
```typescript
{
  isAuthenticated: false,
  user: null,
  status: 'idle',
  errorMessage: null,
}
```

**State transitions**:

```
idle ──[submit form]──► loading
loading ──[success]──► idle (isAuthenticated: true, user: DemoUser)
loading ──[failure]──► error (errorMessage: "Invalid email or password.")
error ──[user types]──► idle (errorMessage: null)
```

---

### StatCard (display-only)

Represents a single summary widget in the dashboard stats row. No Redux state needed —
values are hardcoded in the component.

```typescript
interface StatCard {
  id: 'totalEquity' | 'accounts' | 'netPl' | 'overallProfit';
  label: string;   // Uppercase display label (e.g., "TOTAL EQUITY")
  value: string;   // Formatted display value (e.g., "0,00", "0", "0.0")
  unit?: string;   // Optional suffix (e.g., "€", "%")
  icon?: string;   // Optional CDN image URL for icon asset
}
```

Hardcoded values for this demo:
| id | label | value | unit |
|---|---|---|---|
| `totalEquity` | TOTAL EQUITY | 0,00 | € |
| `accounts` | ACCOUNTS | 0 | — |
| `netPl` | OVERALL NET P/L | 0.0 | % |
| `overallProfit` | OVERALL PROFIT | 0,00 | € |

---

### FigmaAssetMap (module-level)

The centralised asset registry. Defined in `src/assets/figma.ts` — not a TypeScript
interface, just named string constants.

```typescript
// Pattern:
export const ASSET_<DESCRIPTIVE_NAME>: string = '<figma-mcp-url>';
```

See `research.md` § 5 for the full table of constant names and their origins.

---

## State Management Layers

Per constitution Principle V:

| State | Layer | Location |
|---|---|---|
| Auth (isAuthenticated, user, status, error) | Redux (global) | `src/store/authSlice.ts` |
| Password visibility toggle | Component-local (`useState`) | `Input` component |
| Form field values | Component-local (`useState`) | `SignInPage` component |
| View toggle (grid/list) on dashboard | Component-local (`useState`) | `UserProfilePage` component |
| Stat card values | Hardcoded constants | `UserProfilePage` component |

No server/async state → React Query not used for this feature.

---

## Redux Store Shape

```typescript
interface RootState {
  auth: AuthState;
}
```

Typed hooks exported from `src/store/hooks.ts`:
```typescript
export const useAppDispatch: () => AppDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState>;
```
