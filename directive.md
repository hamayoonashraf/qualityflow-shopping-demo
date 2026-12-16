# Directive

## Objective

Review and validate the local synthetic shopping UI using actual Playwright browser pages and fabricated data only.

## Scope

- Synthetic demo login.
- One seeded product, quantity boundaries, and cart summary.
- Mock checkout, payment-failure behavior, confirmation, and duplicate submission.
- Chromium UI tests and headed execution when selected.
- No real credentials, payment processing, external services, or production systems.

## Existing setup

- Application: `index.html`, `styles.css`, `src/app.ts`, and `server.ts`.
- TypeScript and Playwright setup: `tsconfig.json`, `playwright.config.ts`, and `package.json`.
- Page objects: [pages/LoginPage.ts](pages/LoginPage.ts), [pages/ShopPage.ts](pages/ShopPage.ts), and [pages/CheckoutPage.ts](pages/CheckoutPage.ts).
- Existing UI cases: `tests/store.spec.ts` (ten cases).
- Optional reporting exercise: `tests/failure-demo.spec.ts` intentionally fails due to an incorrect test expectation, not an application defect; normal runs exclude it.
- Business rules and limitations: `demo-brief.md`.
- Workflow guide and diagram: [demo-shopping-website Workflow.md](<demo-shopping-website Workflow.md>) and [demo-shopping-website Workflow.svg](<demo-shopping-website Workflow.svg>).
- Historical resolved test-automation issue and its original evidence: `defect.md` and `failure-evidence/`.

## Page-object map

- [LoginPage](pages/LoginPage.ts): email, password, sign-in button, and login error.
- [ShopPage](pages/ShopPage.ts): quantity, add-to-cart action, cart summary, checkout button, and shop error.
- [CheckoutPage](pages/CheckoutPage.ts): fabricated name/address/card, payment-failure toggle, place-order action, and checkout error.

## Stage gates

- Inspect the copied project and summarize its existing UI, rules, tests, and limitations first.
- During Test Cases, review the existing cases. Do not replace or duplicate existing coverage; get approval before adding or changing tests, page objects, app code, configuration, or workflow documentation.
- During Execute, ask whether to run headed or headless. In headed mode, run the direct Playwright command `npx playwright test --headed` and verify that the tests launch actual browser pages.
- Report only results from the current copied project run. Keep failure evidence and defect records accurate; do not claim the historical source-project run was repeated.
- Do not publish, push, or deploy the project.

## Current validation — 2026-12-16

- **Command:** `npx playwright test --headed`
- **Result:** 10 passed, 0 failed, 0 skipped; one worker; 1.2 minutes.
- **Mode:** Headed Chromium; Playwright launched the configured local Chromium browser pages.
- **Evidence:** [playwright-report/index.html](playwright-report/index.html) and [test-results/.last-run.json](test-results/.last-run.json). No failure screenshots or traces were created because all tests passed.
- **Build output:** `npm start` generated `dist/` while Playwright ran the local application.
- **Defects:** No new defects were verified in this copied-project run. The historical source-project locator issue remains documented in [defect.md](defect.md) and was not re-tested as part of this run.
- **Coverage limitations:** The suite does not verify the valid maximum quantity and resulting stock change, required checkout-field validation, or explicit stock/order-count outcomes after payment failure and duplicate submission. These gaps remain untested.
- **Local repository state:** `.github/workflows/ci.yml` has an existing local modification that was not made by the Execute or Report stages. It was not included in the reported test changes.
- No application or test files were changed during this run. Passing local tests do not establish production readiness.
