## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2025-05-14 - Global Lazy-Loading Script Regression
**Learning:** Applying `loading="lazy"` via a global JavaScript loop (e.g., `document.querySelectorAll('img').forEach(...)`) is a performance anti-pattern. It can overwrite optimized native attributes on above-the-fold content (like `fetchpriority="high"`) and delay the initial image load by waiting for the JS bundle to execute and the DOM to be ready.
**Action:** Use native HTML attributes for image optimization. If JS-based lazy loading is necessary, explicitly exclude critical assets using selectors like `img:not([fetchpriority="high"])`.
