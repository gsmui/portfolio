## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - JS-based lazy loading anti-pattern
**Learning:** Applying `loading="lazy"` to images via a global JavaScript loop delays the discovery of above-the-fold images by the browser's preload scanner, hurting First Contentful Paint (FCP) and Largest Contentful Paint (LCP).
**Action:** Use native HTML attributes for `decoding="async"` and `loading="lazy"`. Ensure `loading="lazy"` is only applied to below-the-fold content in the HTML source.
