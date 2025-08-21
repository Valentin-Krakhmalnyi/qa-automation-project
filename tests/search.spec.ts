import { test, expect } from '@playwright/test';

test('search returns results', async ({ page }) => {
  await page.goto('/search');
  await page.getByLabel('Search').fill('laptop');
  await page.getByRole('button', { name: 'Search' }).click();

  const items = page.locator('#results li');
  await expect(items.first()).toBeVisible(); // дождаться появления
  const count = await items.count();
  expect(count).toBeGreaterThan(0);
  await expect(items.first()).toContainText(/laptop/i);
});

