## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-27 - Optimized Search and CRP
**Learning:** Post-load JavaScript loops that apply lazy-loading to all images can harm FCP by delaying the loading of above-the-fold assets. Native HTML attributes are more efficient for the browser's preloader.
**Action:** Move image optimizations to native attributes and ensure critical assets (like header profiles) do not use 'loading="lazy"'.
