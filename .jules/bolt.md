## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-05-07 - Global Lazy-Loading Anti-Pattern
**Learning:** Applying `loading="lazy"` globally via JavaScript (e.g., `document.querySelectorAll('img').forEach(...)`) can inadvertently target above-the-fold assets, delaying the Largest Contentful Paint (LCP). Furthermore, such scripts often run after `DOMContentLoaded`, which is too late to influence the browser's preload scanner effectively.
**Action:** Explicitly set performance attributes (`fetchpriority="high"`, `decoding="async"`) on critical LCP images in the HTML source, and avoid indiscriminate global lazy-loading scripts.
