## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - LCP Optimization and Global Scripts
**Learning:** Global image optimization scripts that blindly apply `loading="lazy"` to all `<img>` tags can inadvertently degrade LCP by delaying the loading of above-the-fold assets.
**Action:** Always use `fetchpriority="high"` for critical above-the-fold images and update global optimization scripts to respect this attribute by skipping lazy loading for these assets.
