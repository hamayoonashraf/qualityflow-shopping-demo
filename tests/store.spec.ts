import { test, expect, type Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ShopPage } from '../pages/ShopPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { loadSecurityScenarios } from './security-data';

async function loginAndAddOne(page: Page) {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('demo@qualityflow.test', 'DemoOnly123!');

  const shop = new ShopPage(page);
  await shop.addToCartWithQuantity(1);
  return { login, shop };
}

test('1. Synthetic login and quantity 1 checkout shows confirmation', async ({ page }) => {
  // What: Sign in, add one mug, and submit a successful mock checkout.
  // Why: This is the primary happy-path browser journey.
  // Expected: The cart is $19.99, the order is confirmed, and a synthetic ID is shown.
  const { shop } = await loginAndAddOne(page);
  await expect(shop.cartSummary).toContainText('QualityFlow Demo Mug × 1');
  await shop.openCheckout();

  const checkout = new CheckoutPage(page);
  await checkout.fillFabricatedDetails();
  await checkout.submit();

  await expect(page.getByRole('heading', { name: 'Order confirmed' })).toBeVisible();
  await expect(page.getByText(/Synthetic order ID: SYN-ORDER-/)).toBeVisible();
  await expect(page.getByText('Paid: $19.99 USD')).toBeVisible();
});

test('2. Invalid synthetic login is rejected', async ({ page }) => {
  // What: Attempt login with wrong synthetic credentials.
  // Why: Authentication must reject invalid input without opening the store.
  // Expected: A clear error is shown and the shop remains hidden.
  const login = new LoginPage(page);
  await login.goto();
  await login.login('not-demo@qualityflow.test', 'WrongPassword');

  await expect(login.error).toHaveText('Invalid synthetic credentials');
  await expect(page.getByRole('heading', { name: 'Seeded product' })).not.toBeVisible();
});

test('9. Unknown synthetic user details are rejected', async ({ page }) => {
  // What: Attempt login with an unknown synthetic email and wrong password.
  // Why: User details that do not match the seeded account must not open the store.
  // Expected: The application reports invalid credentials and keeps the shop hidden.
  const login = new LoginPage(page);
  await login.goto();
  await login.login('unknown@qualityflow.test', 'WrongPassword!');

  await expect(login.error).toHaveText('Invalid synthetic credentials');
  await expect(page.getByRole('heading', { name: 'Seeded product' })).not.toBeVisible();
});

test('10. Special characters and invalid email format are rejected', async ({ page }) => {
  // What: Submit special-character credentials with an invalid email format.
  // Why: Native email validation must prevent malformed login details from reaching the application.
  // Expected: The email field is invalid, the login error remains empty, and the shop stays hidden.
  const login = new LoginPage(page);
  await login.goto();
  await login.email.fill('invalid!email');
  await login.password.fill('Wrong!@#$');
  await login.signIn.click();

  const emailIsValid = await login.email.evaluate((input: HTMLInputElement) => input.validity.valid);
  expect(emailIsValid).toBe(false);
  await expect(login.error).toBeEmpty();
  await expect(page.getByRole('heading', { name: 'Seeded product' })).not.toBeVisible();
});

test('3. Zero cart quantity is rejected', async ({ page }) => {
  // What: Add zero units in the cart.
  // Why: Cart quantity must be at least 1.
  // Expected: A quantity validation error appears and checkout stays unavailable.
  const login = new LoginPage(page);
  await login.goto();
  await login.login('demo@qualityflow.test', 'DemoOnly123!');
  const shop = new ShopPage(page);
  await shop.addToCartWithQuantity(0);

  await expect(shop.error).toHaveText('Quantity must be a whole number from 1 to 5');
  await expect(shop.checkout).toBeDisabled();
});

test('4. Negative cart quantity is rejected', async ({ page }) => {
  // What: Enter a negative quantity.
  // Why: Negative quantities are invalid.
  // Expected: A quantity validation error appears and checkout stays unavailable.
  const login = new LoginPage(page);
  await login.goto();
  await login.login('demo@qualityflow.test', 'DemoOnly123!');
  const shop = new ShopPage(page);
  await shop.addToCartWithQuantity(-1);

  await expect(shop.error).toHaveText('Quantity must be a whole number from 1 to 5');
  await expect(shop.checkout).toBeDisabled();
});

test('5. Fractional cart quantity is rejected', async ({ page }) => {
  // What: Enter 1.5 units.
  // Why: Quantity must be a whole number.
  // Expected: A quantity validation error appears and checkout stays unavailable.
  const login = new LoginPage(page);
  await login.goto();
  await login.login('demo@qualityflow.test', 'DemoOnly123!');
  const shop = new ShopPage(page);
  await shop.addToCartWithQuantity(1.5);

  await expect(shop.error).toHaveText('Quantity must be a whole number from 1 to 5');
  await expect(shop.checkout).toBeDisabled();
});

test('6. Over-stock cart quantity is rejected', async ({ page }) => {
  // What: Enter six units against initial stock of five.
  // Why: Cart quantity cannot exceed available stock.
  // Expected: A quantity validation error appears and checkout stays unavailable.
  const login = new LoginPage(page);
  await login.goto();
  await login.login('demo@qualityflow.test', 'DemoOnly123!');
  const shop = new ShopPage(page);
  await shop.addToCartWithQuantity(6);

  await expect(shop.error).toHaveText('Quantity must be a whole number from 1 to 5');
  await expect(shop.checkout).toBeDisabled();
});

test('7. Mock payment failure creates no confirmation or order', async ({ page }) => {
  // What: Complete checkout while the mock-payment-failure option is enabled.
  // Why: Failed payment must not create an order.
  // Expected: A failure message appears and the confirmation remains hidden.
  const { shop } = await loginAndAddOne(page);
  await shop.openCheckout();

  const checkout = new CheckoutPage(page);
  await checkout.fillFabricatedDetails();
  await checkout.failPayment.check();
  await checkout.submit();

  await expect(checkout.error).toHaveText('Mock payment failed. No order was created.');
  await expect(page.getByRole('heading', { name: 'Order confirmed' })).not.toBeVisible();
});

test('8. Duplicate checkout submission creates no second order', async ({ page }) => {
  // What: Dispatch two checkout submissions synchronously.
  // Why: Repeated submission must not create duplicate orders.
  // Expected: Confirmation remains visible with one unchanged synthetic order ID.
  const { shop } = await loginAndAddOne(page);
  await shop.openCheckout();

  const checkout = new CheckoutPage(page);
  await checkout.fillFabricatedDetails();
  await page.locator('#checkout-form').evaluate((form) => {
    form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true }));
    form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true }));
  });

  await expect(page.getByRole('heading', { name: 'Order confirmed' })).toBeVisible();
  const orderId = await page.locator('#order-id').textContent();
  await expect(orderId).toMatch(/^Synthetic order ID: SYN-ORDER-\d{6}$/);
  if (orderId === null) throw new Error('Order ID was not present');
  await expect(page.locator('#order-id')).toHaveText(orderId);
});

test('11. Script-like login and checkout input is rejected', async ({ page }) => {
  // What: Submit script-like text through login and checkout fields.
  // Why: Synthetic security coverage should verify fields reject non-input text instead of executing or exposing it.
  // Expected: Login native validation rejects the email and checkout rejects script-like name text.
  const scenarios = loadSecurityScenarios();
  const loginScenario = scenarios.find((row) => row.case_id === 'TC-011-LOGIN');
  const checkoutScenario = scenarios.find((row) => row.case_id === 'TC-011-CHECKOUT');

  if (!loginScenario) throw new Error('Missing TC-011-LOGIN row');
  if (!checkoutScenario) throw new Error('Missing TC-011-CHECKOUT row');

  const login = new LoginPage(page);
  await login.goto();
  await login.email.fill(loginScenario.value);
  await login.password.fill('Wrong!@#$');
  await login.signIn.click();

  const emailIsValid = await login.email.evaluate((input: HTMLInputElement) => input.validity.valid);
  expect(emailIsValid).toBe(false);
  await expect(page.getByRole('heading', { name: 'Seeded product' })).not.toBeVisible();

  await login.login('demo@qualityflow.test', 'DemoOnly123!');
  const shop = new ShopPage(page);
  await shop.addToCartWithQuantity(1);
  await shop.openCheckout();

  const checkout = new CheckoutPage(page);
  await checkout.name.fill(checkoutScenario.value);
  await checkout.address.fill('123 Synthetic Test Lane');
  await checkout.card.fill('4242 4242 4242 4242');
  await checkout.submit();

  await expect(checkout.error).toHaveText(
    'Enter the fabricated name, address, and synthetic card',
  );
  await expect(page.locator('script')).not.toContainText(checkoutScenario.value);
});
