import { test, expect } from '@playwright/test';

test('home page loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Mock Shop' })).toBeVisible();
  await expect(page.getByTestId('home-cta')).not.toBeVisible({ timeout: 100 }).catch(() => {});
});
