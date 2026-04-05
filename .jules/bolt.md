## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-04-05 - Interaction & Rendering Bottlenecks
**Learning:** High-frequency event listeners (like search inputs) that perform DOM queries and string operations on every keystroke cause significant main-thread overhead. Additionally, applying lazy-loading to above-the-fold assets (LCP) via JavaScript delays critical image discovery.
**Action:** Memoize static DOM content once on load and implement a 150ms debounce for search inputs. Use native HTML attributes (`decoding="async"`, `fetchpriority="high"`) for LCP images instead of JavaScript-driven lazy loading.
