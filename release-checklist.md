# Release Checklist — demo-eshop

## Current run

- **Date:** 2026-12-17
- **Command:** `npx playwright test --headed`
- **Result:** 11 passed, 0 failed, 0 skipped in 1.1 minutes; one worker.
- **Mode:** Direct headed Chromium run.
- **Run metadata:** [test-results/.last-run.json](test-results/.last-run.json) reports the latest run status.

## Verified

- [x] The local synthetic browser UI suite completed in headed Chromium.
- [x] The configured HTML report was generated: [playwright-report/index.html](playwright-report/index.html).
- [x] Run metadata was generated: [test-results/.last-run.json](test-results/.last-run.json).
- [x] No test failures or new defects were observed in this copied-project run.
- [x] TC-011 script-like checkout input is blocked.
- [x] TC-009 rejected unknown synthetic user details with the existing application error.
- [x] TC-010 verified native browser rejection of an invalid email containing special characters.
- [x] TC-011 script-like checkout name is rejected; DEF-002 is resolved.
- [x] The historical source-project locator issue remains separately documented in [defect.md](defect.md).

## Coverage gaps and limitations

- The valid maximum quantity and resulting stock change were not tested.
- Required checkout-field validation was not tested.
- Payment-failure stock/order-count effects and duplicate-order counts were not explicitly asserted.
- This is a local synthetic application with in-memory state and mocked authentication/payment. No production service, real account, or real transaction was tested.
- The run does not establish production readiness.

## Release assessment

The approved local browser suite passes after the DEF-002 fix. Coverage gaps remain open and no production-readiness conclusion is made.
