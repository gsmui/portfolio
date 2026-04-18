## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-22 - Anti-pattern: Global Lazy Loading Script
**Learning:** Using a JavaScript loop to apply `loading="lazy"` to all images delays the discovery and rendering of above-the-fold assets (LCP), negating the benefits of lazy loading.
**Action:** Use native HTML attributes (`loading="lazy"` for below-the-fold, `fetchpriority="high"` for LCP) and avoid global script-based overrides for critical rendering path assets.
