# Test cases

These are descriptions of the automated tests, not execution results. TC-001 through TC-010 run in the normal suite; TC-DEMO-001 is an opt-in reporting exercise.

**Common prerequisites:** Install the project dependencies and Chromium. The Playwright configuration starts the local synthetic store. Each browser case starts with a fresh page and seeded stock of five.

**Common synthetic data:** Valid login `demo@qualityflow.test` / `DemoOnly123!`; checkout name `Synthetic Shopper` and address `123 Synthetic Test Lane`. No real customer or payment data is used.

## TC-011: Script-like login and checkout input is rejected

- **Purpose/category:** Verify script-like text cannot be accepted by login or checkout text fields.
- **Test data:** Synthetic script strings in `data/security-scenarios.csv`, linked to TC-011.
- **Automated test:** [store.spec.ts](store.spec.ts), case 11.

**Steps**
1. Load the script-like login row and submit the login form.
2. Verify native email validation rejects the value and the store remains hidden.
3. Load the script-like checkout-name row after a valid synthetic login.
4. Fill the checkout with valid synthetic details but the script-like name, then submit.

**Expected result:** The login and checkout flows reject script-like input without executing script or exposing injected content.

## TC-001: Synthetic login and quantity 1 checkout shows confirmation

- **Purpose/category:** Verify the happy-path mock checkout.
- **Test data:** Valid login, quantity 1, common checkout details.
- **Automated test:** [store.spec.ts](store.spec.ts), case 1.

**Steps**
1. Sign in with the valid synthetic login.
2. Add one QualityFlow Demo Mug and check the cart summary.
3. Open checkout, fill the synthetic name and address, and submit the mock order.

**Expected result:** The cart contains one mug; an order confirmation and synthetic order ID appear, with `Paid: $19.99 USD`.

## TC-002: Invalid synthetic login is rejected

- **Purpose/category:** Verify invalid credentials are rejected.
- **Test data:** `not-demo@qualityflow.test` / `WrongPassword`.
- **Automated test:** [store.spec.ts](store.spec.ts), case 2.

**Steps**
1. Open the store login page.
2. Attempt to sign in with the invalid credentials.

**Expected result:** `Invalid synthetic credentials` appears and the seeded-product heading is not visible.

## TC-009: Unknown synthetic user details are rejected

- **Purpose/category:** Verify unknown valid-format synthetic credentials are rejected.
- **Test data:** `unknown@qualityflow.test` / `WrongPassword!`.
- **Automated test:** [store.spec.ts](store.spec.ts), case 9.

**Steps**
1. Open the store login page.
2. Attempt to sign in with unknown synthetic user details.

**Expected result:** `Invalid synthetic credentials` appears and the seeded-product heading is not visible.

## TC-010: Special characters and invalid email format are rejected

- **Purpose/category:** Verify malformed email input is blocked by native browser validation.
- **Test data:** `invalid!email` / `Wrong!@#$`.
- **Automated test:** [store.spec.ts](store.spec.ts), case 10.

**Steps**
1. Open the store login page.
2. Enter the invalid email format and a password containing special characters.
3. Submit the login form.

**Expected result:** The email input fails native validity checking, the custom login error remains empty, and the seeded-product heading is not visible.

## TC-003: Zero cart quantity is rejected

- **Purpose/category:** Verify the lower quantity boundary.
- **Test data:** Valid login, quantity 0.
- **Automated test:** [store.spec.ts](store.spec.ts), case 3.

**Steps**
1. Sign in with the valid synthetic login.
2. Enter quantity 0 and attempt to add the product.

**Expected result:** `Quantity must be a whole number from 1 to 5` appears and checkout is disabled.

## TC-004: Negative cart quantity is rejected

- **Purpose/category:** Verify negative quantities are invalid.
- **Test data:** Valid login, quantity -1.
- **Automated test:** [store.spec.ts](store.spec.ts), case 4.

**Steps**
1. Sign in with the valid synthetic login.
2. Enter quantity -1 and attempt to add the product.

**Expected result:** `Quantity must be a whole number from 1 to 5` appears and checkout is disabled.

## TC-005: Fractional cart quantity is rejected

- **Purpose/category:** Verify quantities must be whole numbers.
- **Test data:** Valid login, quantity 1.5.
- **Automated test:** [store.spec.ts](store.spec.ts), case 5.

**Steps**
1. Sign in with the valid synthetic login.
2. Enter quantity 1.5 and attempt to add the product.

**Expected result:** `Quantity must be a whole number from 1 to 5` appears and checkout is disabled.

## TC-006: Over-stock cart quantity is rejected

- **Purpose/category:** Verify the upper stock boundary.
- **Test data:** Valid login, quantity 6 against initial stock of 5.
- **Automated test:** [store.spec.ts](store.spec.ts), case 6.

**Steps**
1. Sign in with the valid synthetic login.
2. Enter quantity 6 and attempt to add the product.

**Expected result:** `Quantity must be a whole number from 1 to 5` appears and checkout is disabled.

## TC-007: Mock payment failure creates no confirmation or order

- **Purpose/category:** Verify the visible response to a mock payment failure.
- **Test data:** Valid login, quantity 1, common checkout details, simulated payment failure enabled.
- **Automated test:** [store.spec.ts](store.spec.ts), case 7.

**Steps**
1. Sign in, add one mug, and open checkout.
2. Fill the synthetic name and address and select `Simulate payment failure`.
3. Submit the mock order.

**Expected result:** `Mock payment failed. No order was created.` appears and the order-confirmation heading is not visible. The test checks the message and UI, not an independent order count.

## TC-008: Duplicate checkout submission creates no second order

- **Purpose/category:** Exercise duplicate checkout submission.
- **Test data:** Valid login, quantity 1, common checkout details.
- **Automated test:** [store.spec.ts](store.spec.ts), case 8.

**Steps**
1. Sign in, add one mug, and open checkout.
2. Fill the synthetic name and address.
3. Dispatch two checkout form submit events synchronously, as the automated test does.
4. Inspect the confirmation and synthetic order ID.

**Expected result:** Confirmation is visible and the displayed synthetic order ID matches the expected format and remains unchanged during the check. The test does not independently count created orders.

## TC-DEMO-001: Intentionally incorrect cart expectation

- **Purpose/category:** Optional intentional test failure for reporting practice; not a product defect or normal behavior coverage.
- **Prerequisites:** Enable `QUALITYFLOW_FAILURE_DEMO=1` and select `@failure-demo`, as described in the [README](../README.md).
- **Test data:** Valid login and quantity 1.
- **Automated test:** [failure-demo.spec.ts](failure-demo.spec.ts).

**Steps**
1. Sign in with the valid synthetic login.
2. Add one mug.
3. Assert that the cart summary exactly equals the deliberately incorrect text `INTENTIONAL FAILURE: incorrect cart summary`.

**Expected result:** The deliberately incorrect assertion fails. This expectation is for the exercise and is not the correct product behavior.
