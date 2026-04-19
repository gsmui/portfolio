## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - Native vs JS Image Optimization
**Learning:** Using a generic JavaScript loop to apply `loading="lazy"` to all images is an anti-pattern for performance as it delays First Contentful Paint (FCP) for critical above-the-fold assets.
**Action:** Prefer native HTML attributes (`fetchpriority="high"`, `decoding="async"`) for above-the-fold assets and only apply `loading="lazy"` manually to below-the-fold content.
