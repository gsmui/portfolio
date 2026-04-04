## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-04-04 - Debounced Search Input Reference
**Learning:** When implementing debounced event listeners in JavaScript, reference the element's property (e.g., `input.value`) inside the `setTimeout` closure instead of the stale event object (`e.target.value`) for improved robustness.
**Action:** Access element state directly via closure or re-query in debounced callbacks.
