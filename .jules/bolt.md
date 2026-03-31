## 2026-03-21 - Found empty repository
**Learning:** The initial repository /app is empty and origin/main doesn't seem to have files.
**Action:** Investigate other sources like Stitch or hidden volumes.

## 2026-03-21 - Playwright Selector Ambiguity
**Learning:** Using generic text selectors (get_by_text) in Playwright can fail with "strict mode violation" if the design repeats branding or keywords in different roles (e.g., logo vs footer).
**Action:** Use role-based locators (get_by_role) or more specific CSS selectors to ensure reliable frontend verification.

## 2026-03-21 - Native Image Attributes vs Runtime Scripts
**Learning:** Applying `loading="lazy"` or `decoding="async"` via JavaScript on `DOMContentLoaded` is less efficient than native HTML attributes and can actually delay the First Contentful Paint (FCP) of critical above-the-fold assets.
**Action:** Always prefer native HTML attributes for image optimization and avoid global runtime loops that modify image properties.
