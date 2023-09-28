import { test, expect } from '@playwright/test';

test('checkout creates order and navigates to order page', async ({ page }) => {
  await page.goto('/checkout');
  await page.getByLabel('Full name').fill('Alex Tester');
  await page.getByLabel('Address').fill('123 Test St');
  await page.getByRole('button', { name: 'Place Order' }).click();
  await expect(page).toHaveURL(/\/order\/\d+$/);
  await expect(page.locator('#orderTitle')).toContainText('Order #');
});
