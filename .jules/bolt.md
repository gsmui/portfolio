## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-05-08 - LCP vs. Global Lazy-Loading Regressions
**Learning:** Indiscriminate global lazy-loading scripts can catch critical above-the-fold assets (like header images), delaying Largest Contentful Paint. However, removing the global script entirely causes performance regressions for below-the-fold content in auxiliary files.
**Action:** Use targeted selectors (e.g., `img:not([fetchpriority="high"])`) in global optimization scripts to exclude LCP assets while maintaining efficiency for the rest of the application.
