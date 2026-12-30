# demo-eshop

A QA demo project: a small synthetic online store and an automated browser test suite (Playwright with TypeScript) built with QualityFlow. The store runs locally, uses in-memory state and a mock checkout, and handles no real accounts, payments or data.

## What it covers

Flow: sign in with the synthetic demo account, add the single product to the cart, enter fabricated checkout details, submit a mock payment and receive a synthetic order ID.

Rules under test:

- One product (a demo mug) at $19.99 USD, with initial stock of 5.
- Cart quantity must be a whole number from 1 up to the available stock.
- A successful order reduces stock, clears the cart and shows an order ID.
- A mock payment failure creates no order and leaves stock unchanged.
- A repeated checkout submission must not create a second order.
- Script-like text in login and checkout fields is rejected.

## Test suite

11 automated browser tests (real Chromium pages, not service-only), using TypeScript Page Objects.

| Area | Cases | What is checked |
| --- | --- | --- |
| Login | TC-001, TC-002, TC-009, TC-010 | Valid login and checkout, wrong credentials, unknown user, invalid email format |
| Cart quantity | TC-003 to TC-006 | 0, -1, 1.5 and 6 (over stock of 5) are rejected |
| Checkout | TC-007, TC-008 | Mock payment failure, duplicate submission |
| Security input | TC-011 | Script-like text in login and checkout fields is rejected |

Test data for TC-011 is in `data/security-scenarios.csv`. Case descriptions are in [`tests/testcases.md`](tests/testcases.md).

An extra opt-in test, `@failure-demo`, deliberately fails to practise reading failure reports. It is excluded from normal runs and is not an application defect (see [`defect.md`](defect.md), DEMO-001).

## Latest result

All 11 tests passed in a headed Chromium run on 2026-12-17 (see [`release-checklist.md`](release-checklist.md)). Defects recorded in [`defect.md`](defect.md):

- DEF-001: an ambiguous cart-summary locator in the Page Object (test automation defect), fixed.
- DEF-002: checkout accepted a script-like name (application validation defect), found by TC-011 and fixed in `src/app.ts`.

## Tech stack

Node.js 20 or later (CI uses 22), TypeScript, Playwright Test, a small local static server, GitHub Actions.

## Run locally

```powershell
npm ci
npx playwright install chromium
npm run build
npx playwright test
```

Add `--headed` to watch the browser. Playwright starts the app automatically at `http://127.0.0.1:4173`; `npm start` serves it for manual use. The HTML report is written to `playwright-report/`.

To run the intentional failure demo (it is expected to fail):

```powershell
$env:QUALITYFLOW_FAILURE_DEMO = '1'
try { npx playwright test --grep '@failure-demo' } finally { Remove-Item Env:\QUALITYFLOW_FAILURE_DEMO }
```

## CI

`.github/workflows/ci.yml` ("Shopping demo CI") runs the 11 normal tests on every push and pull request and uploads the report and results as an artifact (kept for 7 days). A manual run with the `failure_demo` option runs the intentional failure instead.

## Project layout

```
index.html, styles.css, src/app.ts   store UI and behaviour
server.ts                            local static server
pages/                               Page Objects
tests/                               Playwright specs and test case descriptions
data/                                synthetic test data
.github/workflows/ci.yml             CI workflow
defect.md, release-checklist.md      defect record and validation summary
demo-brief.md                        product rules and scope
```

## Limitations

- Local app only; state is in memory and resets on reload.
- Login and payment are simulated in the browser: no backend, payment provider or order storage.
- Not covered: the maximum valid quantity and its stock effect, required checkout-field validation, and stock and order counts after a payment failure or duplicate submission.
- Not a production-readiness assessment.
