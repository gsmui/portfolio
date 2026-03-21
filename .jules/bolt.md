## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - Adaptive Simulation Optimization
**Learning:** Background simulations that update the DOM (like 'System Health' metrics) should be throttled or paused when off-screen using `IntersectionObserver` or when the tab is hidden via the Page Visibility API. This significantly reduces main-thread work and power consumption.
**Action:** Always wrap non-critical UI simulations in an `IntersectionObserver` and check `document.hidden` before updating.

## 2026-03-21 - Critical Path Performance
**Learning:** External stylesheet links should always be placed before large CDN scripts (like Tailwind) in the `<head>`. This allows the browser to discover and start downloading CSS early, preventing unnecessary FCP delays.
**Action:** Audit `<head>` structure for resource discovery order.
