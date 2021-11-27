import { test, expect } from '@playwright/test';

test('login via UI redirects to profile', async ({ page }) => {
  const email = process.env.DEFAULT_USER_EMAIL || 'tester@example.com';
  await page.goto('/login');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill('secret123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(/\/profile$/);
  await expect(page.locator('[data-test="profile-email"]')).toHaveText(email);
});
