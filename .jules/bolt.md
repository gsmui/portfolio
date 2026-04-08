## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-22 - Optimized Search with Memoization & Debounce
**Learning:** High-frequency event listeners (like 'input' on search) can cause performance lag if they perform DOM queries and string processing on every keystroke.
**Action:** Always memoize expensive lookups (like card text content) on load and apply a 150ms-300ms debounce to the input listener.
