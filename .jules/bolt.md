## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-04-12 - Critical Image Optimization Regression
**Learning:** Global scripts that apply 'loading="lazy"' to all images can inadvertently target above-the-fold assets (like header profiles), significantly hurting Largest Contentful Paint (LCP).
**Action:** Always prefer native HTML attributes ('fetchpriority="high"', 'decoding="async"') for critical images and remove broad JavaScript-based loading overrides.
