## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-22 - LCP Optimization and Input Responsiveness
**Learning:** Applying 'loading="lazy"' via JavaScript to all images indiscriminately delays the Largest Contentful Paint (LCP) if the header image is above the fold. Additionally, frequent DOM querying and 'textContent' processing during search events creates noticeable main-thread jank.
**Action:** Use native 'fetchpriority="high"' and 'decoding="async"' for critical images. Implement debouncing and memoize DOM elements/text for high-frequency interaction points like search filters.
