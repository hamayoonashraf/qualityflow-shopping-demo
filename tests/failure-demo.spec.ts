import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ShopPage } from '../pages/ShopPage';

test('@failure-demo intentionally incorrect cart expectation for reporting practice', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('demo@qualityflow.test', 'DemoOnly123!');

  const shop = new ShopPage(page);
  await shop.addToCartWithQuantity(1);

  // This deliberately incorrect expectation demonstrates reporting, not an app defect.
  await expect(shop.cartSummary).toHaveText('INTENTIONAL FAILURE: incorrect cart summary', { timeout: 1000 });
});
