## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - LCP vs Global Lazy-Loading
**Learning:** Global scripts that blindly apply `loading="lazy"` to all images can significantly regress LCP if they target above-the-fold assets.
**Action:** Explicitly exclude LCP-critical images (e.g., using `fetchpriority="high"`) from global lazy-loading logic.
