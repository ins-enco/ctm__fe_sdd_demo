# Quickstart: Design System Standards

## Verify Token Availability

After implementation, every CSS custom property defined in this feature should be accessible from any CSS Module in the project.

### Test 1: Color tokens resolve correctly

Open any component's `.module.css` and use a new token:
```css
.test { color: var(--color-blue-40); }
```
Expected: The element renders with color `#43ABFF`.

### Test 2: Inter font loads for body text

Inspect body text in the browser DevTools. Expected computed font-family includes `Inter`.

### Test 3: Status tokens map correctly

Use `var(--color-status-connected)` in a CSS Module. Expected: Resolves to `#08BE68` (green).

### Test 4: Component tokens available

Use `var(--modal-bg)` in a CSS Module. Expected: Resolves to the defined dark background color.

### Test 5: Build succeeds

```bash
npm run build
```
Expected: Clean build with no errors. No new runtime dependencies added.

### Test 6: Lint passes

```bash
npm run lint
```
Expected: Zero ESLint errors.
