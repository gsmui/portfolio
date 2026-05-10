## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2025-05-15 - Global Lazy-Loading Anti-pattern
**Learning:** A global script applying `loading="lazy"` to all `<img>` tags will include critical above-the-fold assets (like the hero image), which degrades Largest Contentful Paint (LCP) performance.
**Action:** Explicitly exclude high-priority images using `fetchpriority="high"` and update lazy-loading selectors to skip these assets (e.g., `img:not([fetchpriority='high'])`).
