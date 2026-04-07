# Research: Sign In & User Profile Demo Pages

**Branch**: `001-signin-profile-demo` | **Phase**: 0 | **Date**: 2026-04-07

## Decision Log

---

### 1. Page Navigation Without a Routing Library

**Decision**: Conditional rendering driven by Redux auth state (`authSlice.isAuthenticated`).
`App.tsx` renders `<SignInPage>` when unauthenticated and `<UserProfilePage>` when
authenticated. No URL changes, no browser history entries.

**Rationale**: The constitution explicitly prohibits adding a routing library. Redux is
already the designated mechanism for cross-cutting global state, and the authentication
flag is the single condition that governs which page is shown. This is the minimal
viable implementation.

**Alternatives considered**:
- Hash-based manual routing: adds complexity without benefit for 2 pages.
- React Router DOM: ruled out by constitution (no routing library yet).

---

### 2. In-Memory Mock Authentication Module

**Decision**: A synchronous TypeScript module (`src/features/auth/mock/mockAuth.ts`)
exporting a single `authenticate(email, password)` function that returns a `Promise<DemoUser | null>`.
Credentials are hardcoded constants. Async signature (Promise) is used to mirror a real
auth API contract so future backend integration requires only replacing the implementation,
not the calling code.

Hardcoded demo credentials:
- Email: `demo@ctm.com`
- Password: `Demo1234`
- Name: Christina Sommer
- Initials: CS

**Rationale**: Spec FR-003 requires mock auth with no backend. Using a Promise return
type preserves interface compatibility with a future real auth endpoint.

**Alternatives considered**:
- localStorage persistence: spec explicitly states session lasts only the browser tab's
  lifetime — rejected.
- Multiple users: one demo user is sufficient per spec Assumptions.

---

### 3. Design Tokens as CSS Custom Properties

**Decision**: All Figma design tokens are defined as CSS custom properties in
`src/styles/tokens.css`. Components reference `var(--token-name)` directly in their
CSS Modules. No JavaScript-side token object.

Token mapping from Figma:

```css
/* Colour palette */
--color-dark-90: #0A0A15;
--color-dark-80: #121526;
--color-dark-70: #1A1D33;
--color-dark-60: #202541;
--color-dark-50: #292E52;
--color-dark-60-op70: rgba(29, 33, 58, 0.7);
--color-blue-90: #0F2C6C;
--color-blue-90-op40: rgba(15, 44, 108, 0.4);
--color-blue-60: #0E80F6;
--color-text-100: #E4F1FE;
--color-text-80: #A9B9CD;
--color-text-60: #6E809B;
--color-modal-stroke: #526BAF;

/* Shadows */
--shadow-blue-btn: 0px 2px 10px 0px rgba(28, 49, 166, 0.8);
--shadow-z10: 0px 2px 15px rgba(10, 10, 21, 0.5);

/* Typography */
--font-family: 'Manrope', sans-serif;
--font-size-12: 12px;
--font-size-14: 14px;
--font-size-16: 16px;
--font-size-18: 18px;
--font-size-22: 22px;
--font-size-26: 26px;
--font-size-28: 28px;
--font-size-34: 34px;
--font-size-38: 38px;
--font-size-46: 46px;
--line-height-h3: 1.1;
--line-height-title: 1.25;
--line-height-body: 1.54;
--line-height-body-sm: 1.64;
--line-height-display: 1.2;
```

**Rationale**: Pure CSS custom properties require zero JavaScript overhead, work with
CSS Modules via `var()`, and satisfy the constitution's CSS-only styling principle.
They also allow global theme changes with a single variable override.

**Alternatives considered**:
- JS token object imported into CSS Modules: requires CSS-in-JS or inline styles —
  both prohibited by constitution.
- Tailwind arbitrary values: prohibited by constitution.

---

### 4. Responsive Strategy (1440px → 768px)

**Decision**: Pixel-accurate layout at the Figma reference viewport of 1440px. For
viewports between 768px and 1439px, use CSS Media Queries with `max-width` breakpoints
to adapt layout (fluid columns, adjusted padding/font-sizes). No content is clipped
or hidden at 768px.

Key breakpoints:
- `≥ 1440px`: Full Figma-specified layout (absolute card positioning, fixed sidebar).
- `1024px – 1439px`: Card becomes fluid width; sidebar remains collapsed; header link
  repositions.
- `768px – 1023px`: Sign-in card becomes near full-width; dashboard switches to a
  single-column stat card stack.

**Rationale**: Spec edge case requires no breakage at 768px. Figma baseline is 1440px.
Progressive adaptation via media queries is the standard CSS-only approach.

**Alternatives considered**:
- CSS container queries: well-supported but adds complexity not needed for 2 pages.
- Fixed 1440px only: violates spec edge case requirement at 768px.

---

### 5. Figma CDN Asset URL Strategy

**Decision**: All Figma MCP asset URLs are centralised in `src/assets/figma.ts` as
named TypeScript string constants. Components import from this file — never hardcode
URLs inline.

**⚠️ Known Limitation**: Figma MCP asset URLs are time-limited (expire within 7 days of
generation). Before running the app, confirm the URLs in `figma.ts` are still valid.
If expired, re-fetch using the Figma MCP tools (`get_design_context` or `get_screenshot`
with the same node IDs) and update the constants.

Current asset constants (valid until ~2026-04-14):

| Constant | Asset | Node origin |
|---|---|---|
| `ASSET_CTM_LOGO` | CTM logo (text, dark bg) | Sign In: `3209:17562` |
| `ASSET_BG_SIGNIN` | Atmospheric background image | Sign In: `3209:17562` |
| `ASSET_BLUR_CIRCLE_MINI` | Blurred glow circle (small) | Sign In card |
| `ASSET_EYE_ICON` | Eye toggle icon frame | Sign In password field |
| `ASSET_BG_DASHBOARD` | Dashboard header background | Dashboard: `3209:19163` |
| `ASSET_CTM_LOGO_DASHBOARD` | CTM logo (sidebar) | Dashboard sidebar |
| `ASSET_BLUR_CIRCLE_LARGE` | Blurred glow circle (large) | Dashboard accounts panel |
| `ASSET_FLAG_FR` | French flag (language selector) | Dashboard header |
| `ASSET_ICON_WALLET` | Wallet icon | Accounts stat card |
| `ASSET_ICON_ARROWS_UP_DOWN` | ArrowsUpDown icon | P/L stat card |
| `ASSET_ICON_TREND_UP` | TrendUp icon | Overall Profit stat card |
| `ASSET_ICON_SQUARES_FOUR` | SquaresFour icon | Active nav + grid toggle |
| `ASSET_ICON_LIST` | List icon | List view toggle |
| `ASSET_ICON_ADD` | Add/Plus icon | Empty accounts CTA |
| `ASSET_ICON_CARET_DOWN` | CaretDown icon | Language + avatar menus |

**Rationale**: Centralising URLs in one file makes re-fetching expired URLs a
single-file edit rather than a cross-codebase search-and-replace. User explicitly
requested this pattern.

**Alternatives considered**:
- Downloading assets to `public/`: would eliminate the expiry problem but requires
  manual download step and adds binary files to git — rejected for demo simplicity.
- Importing URLs inline: violates the user's explicit instruction.

---

### 6. React Query Usage

**Decision**: React Query is NOT used for this feature. All auth state is managed via
Redux Toolkit (`authSlice`). There is no asynchronous data fetching from a server.

**Rationale**: The constitution designates React Query for server/async state. Since
the entire authentication is in-memory mock with no real server, React Query adds
zero value here. It remains available for future features that do hit a server.

**Alternatives considered**:
- Using React Query to wrap mock auth: artificial complexity with no benefit.

---

### 7. SVG Icon Implementation

**Decision**: Icons referenced in the Figma design that are simple vector shapes (eye
toggle, caret down, nav icons) are implemented as custom React SVG components under
`src/components/ui/icons/`. Icons that are bitmap images in the Figma design (wallet,
trend-up, arrows-up-down, etc.) are loaded via `src/assets/figma.ts` CDN URLs using
`<img>` elements.

Custom SVG components to build:
- `<EyeIcon />` / `<EyeOffIcon />` — password visibility toggle
- `<CaretDownIcon />` — dropdown indicators

Icon images from CDN (via figma.ts):
- Wallet, ArrowsUpDown, TrendUp, SquaresFour, List, Add/Plus

**Rationale**: Simple geometric icons warrant custom SVG for crisp rendering at any
scale and zero HTTP request cost. Bitmap/complex icons are served from the Figma CDN
to avoid manual SVG extraction work.
