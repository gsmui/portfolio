## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - Search Filter Performance Optimization
**Learning:** The 'Open Source Registry' search filter (id '#package-search') in `index.html` is optimized with a 150ms debounce and memoization of package card text to prevent performance bottlenecks caused by frequent DOM queries and string processing.
**Action:** Always prioritize performance optimizations on high-frequency interaction points (e.g., search inputs) and avoid repetitive DOM querying by using an Array.from map created once on load.

## 2026-03-21 - Native Image Attributes for Above-the-fold
**Learning:** The legacy JavaScript-based image optimization loop in `index.html` was removed in favor of native HTML attributes (`decoding="async"`, `fetchpriority="high"`) to prevent delaying First Contentful Paint (FCP) on critical above-the-fold assets like the header profile image.
**Action:** Apply `fetchpriority="high"` and `decoding="async"` directly to critical above-the-fold assets in HTML and avoid runtime JS-based injection for these elements.
