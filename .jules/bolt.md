## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2024-05-22 - LCP vs Global Lazy-Loading Collision
**Learning:** Global scripts that apply 'loading=lazy' to all images can inadvertently delay the Largest Contentful Paint (LCP) if they target above-the-fold assets.
**Action:** Use the ':not([fetchpriority="high"])' selector in global image scripts to ensure critical assets remain prioritized.

## 2024-05-22 - Search Filter Memoization
**Learning:** Re-querying the DOM and calling .textContent.toLowerCase() on every keystroke during a search is a common bottleneck. Memoizing elements and text once on load yields a massive performance gain for static lists.
**Action:** Pre-calculate search metadata (element + lowercase text) for static components on page initialization.
