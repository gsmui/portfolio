import { test, expect } from '@playwright/test';

test('verify full portfolio sections and interactivity', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('file://' + process.cwd() + '/index.html');

  // 1. Verify Hero
  await expect(page.locator('#hero')).toBeVisible();

  // 2. Verify Stack & Registry
  await expect(page.locator('#stack')).toBeVisible();
  const searchInput = page.locator('#package-search');
  await expect(searchInput).toBeVisible();

  // Test search with QueryGuard (matches actual content)
  await searchInput.fill('QueryGuard');
  // Wait for debounce (150ms)
  await page.waitForTimeout(300);
  const guardCard = page.locator('.package-card:has-text("QueryGuard")');
  await expect(guardCard).toBeVisible();

  // 3. Verify FAQ Interactivity
  const faqSection = page.locator('#faq');
  await expect(faqSection).toBeVisible();
  const firstQuery = faqSection.locator('div.faq-item').first();
  await firstQuery.click();
  const queryContent = firstQuery.locator('p.faq-answer');
  await expect(queryContent).toBeVisible();

  // 4. Verify Health Monitor
  const threadCount = page.locator('#thread-count');
  await expect(threadCount).toBeVisible();
  const initialValue = await threadCount.innerText();
  await page.waitForTimeout(2500); // Wait for simulation interval
  const newValue = await threadCount.innerText();
  expect(Number(newValue)).toBeGreaterThan(0);

  await page.screenshot({ path: 'final_verification.png', fullPage: true });
});
