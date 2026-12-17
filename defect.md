# Defect Record

## DEF-001: Ambiguous cart-summary POM locator

- **Status:** Resolved
- **Classification:** Test automation defect, not an application behavior defect
- **Evidence-based impact:** The primary happy-path test could not identify the cart summary uniquely because the POM locator matched both the product heading and the cart summary paragraph.
- **Reproduction:**
  1. Run `npx playwright test --headed`.
  2. Execute test 1, "Synthetic login and quantity 1 checkout shows confirmation".
- **Expected:** The POM should resolve one cart-summary element.
- **Actual:** `getByText(/QualityFlow Demo Mug|Cart is empty/)` matched two elements and Playwright raised a strict mode violation.
- **Root cause:** The cart-summary locator used broad text matching shared with the product heading.
- **Original run:** 7 passed, 1 failed.
- **Approved fix:** Changed `ShopPage.cartSummary` in the original JavaScript page object to `page.locator('#cart-summary')`. The current TypeScript counterpart is [pages/ShopPage.ts](pages/ShopPage.ts).
- **Verification:** Focused headed rerun passed 1 test. Full headed rerun passed 8 tests with 0 failures.
- **Historical fix file:** `pages/ShopPage.js` (now [pages/ShopPage.ts](pages/ShopPage.ts) after conversion).
- **Original evidence:** [Failure snapshot](failure-evidence/2026-12-13T2219-01/store-1-Synthetic-login-an-d4b22-checkout-shows-confirmation/test-failed-1.png), [trace](failure-evidence/2026-12-13T2219-01/store-1-Synthetic-login-an-d4b22-checkout-shows-confirmation/trace.zip), [run snapshot](failure-evidence/2026-12-13T2219-01/run.txt)
- The original focused and full rerun results are historical source-project results, not validation of a newly copied project. The copied project's separate run is recorded below.

## Copied-project test run — 2026-12-16

- **Target:** `C:\Users\Hamayoon\OneDrive\Documents\workspace\demo-eshop`
- **Command:** `npx playwright test --headed`
- **Result:** 10 passed, 0 failed, 0 skipped in 1.2 minutes; actual headed Chromium browser pages were exercised.
- **Suite change:** TC-009 and TC-010 were added and approved before this run. TC-009 covers unknown valid-format synthetic credentials; TC-010 covers special characters and invalid email format under native browser validation.
- **Verified defects:** No new defects were verified in this run.
- **Failure evidence:** None generated because all tests passed.
- **HTML report:** [playwright-report/index.html](playwright-report/index.html)
- This run does not repeat or replace the historical source-project runs above. DEF-001 remains the historical, resolved test-automation issue; it is not a defect observed in this copied-project run.

## DEF-002: Script-like checkout name is accepted

- **Status:** Resolved
- **Classification:** Application validation defect
- **Evidence-based impact:** Checkout can accept a script-like name when the address and synthetic card are otherwise valid, so the name field does not enforce the requested synthetic-input rejection behavior.
- **Reproduction:**
  1. Run `npx playwright test --headed`.
  2. Execute TC-011.
  3. Submit the script-like `<img src=x onerror=window.__qualityflowInjected=true>` checkout name with a valid address and synthetic card.
- **Expected:** Checkout should reject script-like name text and show the existing fabricated-details validation alert.
- **Actual:** No checkout validation alert appeared; the test timed out waiting for `getByRole('alert')`.
- **Root cause:** Not established yet. Reproduction shows the checkout name field is not rejected by the current validation logic.
- **Approved fix:** Updated `src/app.ts` to reject checkout names containing markup characters. The existing fabricated-details validation alert is shown.
- **Verification:** TC-011 passed in a focused headed rerun. The full headed suite then passed 11 tests with 0 failures.
- **Original failure:** [Text snapshot](failure-evidence/2026-12-17T1441-07/failure.txt), [screenshot](failure-evidence/2026-12-17T1441-07/test-failed-1.png), [trace](failure-evidence/2026-12-17T1441-07/trace.zip), [error context](failure-evidence/2026-12-17T1441-07/error-context.md).
- **Retest evidence:** [Text snapshot](failure-evidence/2026-12-17T1451-29/retest.txt).

## Copied-project test run — 2026-12-17

- **Target:** `C:\Users\Hamayoon\OneDrive\Documents\workspace\demo-eshop`
- **Command:** `npx playwright test --headed`
- **Result:** 10 passed, 1 failed, 0 skipped in 1.7 minutes; actual headed Chromium browser pages were exercised.
- **Suite change:** TC-011 was added and approved. It verifies script-like login email and checkout name handling.
- **Verified defects:** DEF-002 was resolved by the approved `src/app.ts` fix and passed focused plus full-suite verification.
- **Failure evidence:** [failure-evidence/2026-12-17T1441-07/](failure-evidence/2026-12-17T1441-07/)
- **HTML report:** [playwright-report/index.html](playwright-report/index.html)

## DEMO-001: Intentional incorrect cart expectation

- **Status:** Intentional demonstration; not an application defect.
- **Purpose:** Practice reviewing and reporting a failing browser test.
- **Reproduction:** Set `QUALITYFLOW_FAILURE_DEMO=1`, then run `npx playwright test --grep @failure-demo`. This intentionally exits with failure.
- **Test expectation:** `INTENTIONAL FAILURE: incorrect cart summary` (deliberately wrong).
- **Actual cart:** `QualityFlow Demo Mug × 1 — $19.99 USD` in the local demonstration run.
- **Root cause:** The test deliberately asserts incorrect text. The actual cart behavior is consistent with the demo rules; do not report this as a product defect.
- **Local verification:** One intentionally failing test on 2026-12-16; [screenshot](failure-evidence/intentional-demo-2026-12-16/failure-demo--failure-demo-93f23-tion-for-reporting-practice/test-failed-1.png), [trace](failure-evidence/intentional-demo-2026-12-16/failure-demo--failure-demo-93f23-tion-for-reporting-practice/trace.zip), and [error context](failure-evidence/intentional-demo-2026-12-16/failure-demo--failure-demo-93f23-tion-for-reporting-practice/error-context.md).
- The demonstration is excluded from normal test runs; it is not a verified failure of the normal regression suite.
