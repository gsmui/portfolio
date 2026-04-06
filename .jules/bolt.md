## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2025-05-15 - Search Performance & Critical Path Optimization
**Learning:** In single-file SPA architectures, runtime JavaScript loops that modify all images (e.g., for lazy loading) delay the main thread and can negatively impact TBT/FCP. Additionally, frequent DOM queries (querySelectorAll) and property access (textContent) during input events are common bottlenecks.
**Action:** Use native HTML attributes (`decoding`, `fetchpriority`) for images instead of JS-based polyfills, and memoize DOM elements and their searchable text once at load time for O(1) text lookups during search.
