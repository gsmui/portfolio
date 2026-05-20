import { test, expect } from '@playwright/test';

test('verify full portfolio sections and interactivity', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1600 });
  await page.goto('file://' + process.cwd() + '/index.html');

  // 1. Verify Hero
  await expect(page.locator('#hero')).toBeVisible();

  // 2. Verify Stack & Registry
  await expect(page.locator('#stack')).toBeVisible();
  const searchInput = page.locator('#package-search');
  await expect(searchInput).toBeVisible();

  // Test Search Filter (Debounced)
  await searchInput.fill('QueryGuard');
  await page.waitForTimeout(300); // Wait for 150ms debounce + safety
  const queryGuardCard = page.locator('.package-card:has-text("QueryGuard")');
  const kineticUICard = page.locator('.package-card:has-text("Kinetic-UI")');
  await expect(queryGuardCard).toBeVisible();
  await expect(kineticUICard).not.toBeVisible();

  // 3. Verify Metrics
  await expect(page.locator('#metrics')).toBeVisible();

  // 4. Verify FAQ Interactivity
  const faqSection = page.locator('#faq');
  await expect(faqSection).toBeVisible();
  const firstQuery = faqSection.locator('.faq-item').first();
  await firstQuery.click();
  const queryContent = firstQuery.locator('.faq-answer');
  await expect(queryContent).toBeVisible();

  // 5. Verify Health Monitor
  const threadCount = page.locator('#thread-count');
  await expect(threadCount).toBeVisible();
  const initialValue = await threadCount.innerText();
  // Since visibility check is implemented, it should update while page is active
  await page.waitForTimeout(2500);
  const newValue = await threadCount.innerText();
  expect(Number(newValue)).toBeGreaterThan(0);

  // 6. Verify Image Optimizations
  const headerImg = page.locator('header img');
  const fetchPriority = await headerImg.getAttribute('fetchpriority');
  const loadingAttr = await headerImg.getAttribute('loading');
  expect(fetchPriority).toBe('high');
  expect(loadingAttr).toBeNull(); // Should NOT be lazy loaded

  await page.screenshot({ path: 'final_verification.png', fullPage: true });
});
