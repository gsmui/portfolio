## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - Interaction Point Optimization
**Learning:** Performance optimizations on high-frequency interaction points (like a search input) provide a more noticeable UX improvement than low-frequency background tasks. Debouncing (150ms) and memoizing DOM content significantly reduces main-thread jank.
**Action:** Prioritize debouncing and result memoization for any real-time filtering features.
