## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-05-15 - LCP and Resource Hygiene
**Learning:** Global image lazy-loading scripts can regress LCP if they target above-the-fold assets. Critical images should use fetchpriority="high" and be excluded from lazy-loading. Additionally, committing binary verification artifacts (screenshots) bloats the repository and fails code reviews.
**Action:** Always exclude fetchpriority="high" images from lazy-loading scripts. Ensure all temporary verification folders and binary artifacts are deleted before submission.
