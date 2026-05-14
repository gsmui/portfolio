## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-05-14 - Search Memoization vs DOM Queries
**Learning:** For interactive search filters, memoizing DOM elements and their text content on load avoids O(N) DOM traversals and text processing on every keystroke, keeping the main thread free.
**Action:** Always memoize searchable card data when the collection is static.

## 2026-05-14 - LCP and Lazy Loading Conflict
**Learning:** Global lazy-loading scripts that blindly target all <img> tags can delay LCP if they hit the primary hero image.
**Action:** Use fetchpriority="high" to identify LCP assets and exclude them from lazy-loading scripts using the :not() CSS selector.
