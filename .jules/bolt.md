## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - Optimized Search and LCP
**Learning:** Manual JavaScript-based lazy loading loops for all images can negatively impact LCP if they include above-the-fold assets. Memoization and debouncing on search inputs significantly improve Interaction to Next Paint (INP) for content-heavy lists.
**Action:** Use native HTML attributes like `fetchpriority="high"` and `decoding="async"` for critical assets and always debounce high-frequency DOM-interacting events like `input`.
