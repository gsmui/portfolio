## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-22 - Search Filter Optimization
**Learning:** For client-side search in vanilla JavaScript, memoizing text content and debouncing input events are highly effective ways to reduce main thread blocking and DOM overhead.
**Action:** Always check high-frequency interaction points like search inputs for opportunities to reduce DOM queries and unnecessary re-renders/layout shifts.
