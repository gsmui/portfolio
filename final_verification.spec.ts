import { test, expect } from '@playwright/test';

test('verify full portfolio sections and interactivity', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('file://' + process.cwd() + '/index.html');

  // 1. Verify Hero & Features
  await expect(page.locator('#hero')).toBeVisible();
  await expect(page.locator('#features')).toBeVisible();

  // 2. Verify Stack & Registry
  await expect(page.locator('#stack')).toBeVisible();
  const searchInput = page.locator('#package-search');
  await expect(searchInput).toBeVisible();
  await searchInput.fill('QueryGuard');
  // Wait for debounce (150ms)
  await page.waitForTimeout(500);
  const guardCard = page.locator('.package-card:has-text("QueryGuard")');
  await expect(guardCard).toBeVisible();

  // 3. Verify Timeline & Portfolio
  await expect(page.locator('#timeline')).toBeVisible();
  await expect(page.locator('#portfolio')).toBeVisible();

  // 4. Verify FAQ Interactivity
  const faqSection = page.locator('#faq');
  await expect(faqSection).toBeVisible();
  const firstQuery = faqSection.locator('div.bg-surface-container-low').first();
  await firstQuery.click();
  const queryContent = firstQuery.locator('p.mt-4');
  // Since it might be hidden/shown via JS, we check if it exists or toggle class
  // The script uses .classList.toggle('hidden')
  // We can just check if it's visible after click
  await expect(queryContent).toBeVisible();

  // 5. Verify About & Health Monitor
  await expect(page.locator('#about')).toBeVisible();
  const threadCount = page.locator('#thread-count');
  await expect(threadCount).toBeVisible();
  const initialValue = await threadCount.innerText();
  await page.waitForTimeout(2500); // Wait for simulation interval
  const newValue = await threadCount.innerText();
  // It might be the same if random noise is 0, but usually it changes
  // We just ensure it's still there and a number
  expect(Number(newValue)).toBeGreaterThan(0);

  await page.screenshot({ path: 'final_verification.png', fullPage: true });
});
