# Demo Brief

## Purpose

This is a fictional local GUI practice project for the QualityFlow QA Agent. It contains a working browser UI and eight preconfigured Playwright UI cases. The app uses synthetic data and a local mock checkout only.

## Workflow

Sign in with the synthetic demo account, add a product to the cart, enter fabricated checkout details, and submit a mock payment to see an order confirmation.

## Scope and business rules

- The only product is a QualityFlow Demo Mug priced at $19.99 USD.
- Initial stock is five units. Cart quantity must be a whole number from 1 through available stock.
- A successful order reduces in-memory stock by the purchased quantity, clears the cart, and displays a synthetic order ID.
- Checkout requires a fabricated name, address, and the displayed synthetic test card number.
- The mock payment failure option creates no order and does not change stock.
- A repeated submission in the same app session must not create another order.
- There are no discounts, taxes, or shipping charges; the total is quantity multiplied by $19.99 USD.

## Existing test scope

The template includes eight TypeScript browser UI cases in `tests/store.spec.ts` and page objects in `pages/`. They cover the quantity-one happy path, invalid login, invalid quantity boundaries, mock payment failure, and duplicate submission. Review this suite during Test Cases; do not overwrite or duplicate its cases. Propose additional tests only if the user approves them.

These are real browser tests that interact with the local page. Selecting headed mode during Execute should open a visible Chromium browser. A passed service-only test would not demonstrate this GUI flow.

`tests/failure-demo.spec.ts` is an additional opt-in reporting exercise with a deliberately incorrect expectation. It fails intentionally and is not an application defect; normal runs exclude it. See `DEMO-001` in `defect.md`.

## Limitations

- Local static app only; state is in memory and resets when the app is reloaded.
- Authentication and payment are client-side simulations; there is no real account, backend, payment provider, or order persistence.
- Use only the fabricated data supplied by the demo. Do not connect external services or use real personal, account, payment, or financial data.
- The bundled tests cover only the scenarios listed above; they do not establish production readiness.
- `defect.md` and `failure-evidence/` preserve an earlier resolved test-automation locator issue from the source project. It is not a seeded application defect or a current run result for a copied project.
