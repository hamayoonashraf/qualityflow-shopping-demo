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
- **Result:** 8 passed, 0 failed, 0 skipped in 55.8 seconds; actual headed Chromium browser pages were exercised.
- **Verified defects:** No new defects were verified in this run.
- **Failure evidence:** None generated because all tests passed.
- **HTML report:** [playwright-report/index.html](playwright-report/index.html)
- This run does not repeat or replace the historical source-project runs above. DEF-001 remains the historical, resolved test-automation issue; it is not a defect observed in this copied-project run.
