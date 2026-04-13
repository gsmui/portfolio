## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - Native Image Optimization vs. JS Loops
**Learning:** Programmatically applying `loading="lazy"` to all images via a JavaScript loop delays FCP/LCP and can incorrectly target critical above-the-fold assets. Native attributes like `fetchpriority="high"` and `decoding="async"` are more efficient for LCP.
**Action:** Always prefer native HTML attributes for image optimization and manually exclude above-the-fold assets from lazy loading.
