## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-28 - Native Image Optimization vs JS Loop
**Learning:** Applying image optimizations (like loading="lazy" or decoding="async") via a JavaScript loop on DOMContentLoaded is less efficient than native HTML attributes. Furthermore, applying loading="lazy" to all images indiscriminately delays First Contentful Paint (FCP) for above-the-fold assets.
**Action:** Always prefer native HTML attributes for image optimization. Manually apply decoding="async" to above-the-fold images and restrict loading="lazy" to below-the-fold content.
