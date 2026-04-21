## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-22 - Global Lazy-Loading Anti-Pattern
**Learning:** The codebase previously used a generic JavaScript loop to apply `loading="lazy"` to all images. This is a performance anti-pattern as it delays the Largest Contentful Paint (LCP) by applying lazy loading to critical above-the-fold assets like the header profile image.
**Action:** Remove global lazy-loading scripts and instead use native HTML attributes (`decoding="async"`, `fetchpriority="high"`) for critical assets and individual `loading="lazy"` for below-the-fold content.
