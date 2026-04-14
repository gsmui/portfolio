## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - Above-the-fold Image Optimization
**Learning:** Using a catch-all JavaScript loop to apply 'loading="lazy"' to all images indiscriminately delays the Largest Contentful Paint (LCP) for critical above-the-fold assets like the header profile image.
**Action:** Use native HTML attributes like 'decoding="async"' and 'fetchpriority="high"' for critical images and ensure they are NOT lazy-loaded.

## 2026-03-21 - Search Interaction Performance
**Learning:** In-DOM text searches that trigger on every 'input' event without debouncing or memoization cause UI jank and high CPU usage during rapid typing.
**Action:** Implement a 150ms debounce and memoize the target element text content once at DOM load to keep the main thread clear.
