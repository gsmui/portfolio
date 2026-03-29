## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-22 - Optimizing search with memoization and debounce
**Learning:** Even simple client-side search filters can become bottlenecks if they perform DOM access and string conversions on every keystroke. Memoizing text content and debouncing the input significantly reduces main-thread work.
**Action:** Always consider debouncing and pre-caching DOM-derived state for high-frequency user interactions.
