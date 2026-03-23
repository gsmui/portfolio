## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2024-03-23 - Performance Optimization Patterns
**Learning:** For single-page applications with many repeated elements, memoizing text content and debouncing search inputs (150ms) significantly reduces main-thread work. Additionally, using IntersectionObserver and Page Visibility API for background simulations prevents CPU waste.
**Action:** Apply these patterns to all similar list-filtering or simulation features in the codebase.
