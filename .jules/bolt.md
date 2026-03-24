## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - Readability vs. Micro-optimizations
**Learning:** Optimizing a low-frequency (2000ms) timer with IntersectionObserver and Page Visibility APIs adds ~40 lines of complexity for negligible CPU gain and introduces edge cases (like state sync on tab switch). It sacrifices code readability for non-bottleneck code.
**Action:** Prioritize optimizations in high-frequency interaction points (like search inputs) where debouncing and memoization provide measurable UX benefits without excessive complexity.
