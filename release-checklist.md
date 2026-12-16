# Release Checklist — demo-eshop

## Current run

- **Date:** 2026-12-15
- **Command:** `npx playwright test --headed`
- **Result:** 8 passed, 0 failed, 0 skipped; one worker.
- **Runtime:** Node.js 22.17.0, local Playwright 1.66.0, cached Chromium.
- **Dependency setup:** Approved `npm ci` succeeded; npm reported 0 vulnerabilities and a non-fatal warning about an unparseable `.npmrc` `allow-scripts` entry (`appium sharp`).

## Verified

- [x] The local synthetic browser UI suite completed in headed Chromium.
- [x] The configured HTML report was generated: [playwright-report/index.html](playwright-report/index.html).
- [x] Run metadata was generated: [test-results/.last-run.json](test-results/.last-run.json).
- [x] No test failures or new defects were observed in this copied-project run.
- [x] The historical source-project locator issue remains separately documented in [defect.md](defect.md).

## Coverage gaps and limitations

- The valid maximum quantity and resulting stock change were not tested.
- Required checkout-field validation was not tested.
- Payment-failure stock/order-count effects and duplicate-order counts were not explicitly asserted.
- This is a local synthetic application with in-memory state and mocked authentication/payment. No production service, real account, or real transaction was tested.
- The run does not establish production readiness.

## Release assessment

The approved local browser suite passed. Coverage gaps above remain open; no production-readiness conclusion is made.
