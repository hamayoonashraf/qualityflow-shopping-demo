# Mini Online Store GUI: Workflow Guide

![Shopping demo workflow](demo-shopping-website%20Workflow.svg)

This project is a local-only synthetic store with a real browser UI. A signed-in shopper validates a cart quantity, proceeds through mock checkout, and receives a synthetic order confirmation. Headed Playwright tests open visible Chromium pages.

## Main flow

1. Open the app at `http://127.0.0.1:4173`.
2. Sign in with the synthetic demo credentials.
3. Review the single seeded mug at $19.99 USD.
4. Add a whole-number quantity from 1 through the current stock.
5. Open checkout and enter fabricated details.
6. Submit a mock payment.
7. On success, reduce stock, clear the cart, and show a synthetic order ID.

## Structure

- `index.html`: login, shop, cart, checkout, and confirmation UI.
- `styles.css`: local presentation.
- `src/app.ts`: synthetic state and UI behavior.
- `server.ts`: local static server.
- `pages/`: TypeScript Page Object Model files.
- `tests/`: TypeScript Playwright specs.
- `tsconfig.json` and `package.json`: build configuration, local scripts, and dependencies.
- `dist/`: generated JavaScript, produced by `npm run build` or `npm start`.

## Validation

The eight preconfigured Playwright browser UI cases cover synthetic login, quantity validation, checkout success, mock payment failure, and duplicate submission. After `npm ci`, install Chromium with `npx playwright install chromium` if needed. Use the `Execute` stage to select headed or headless mode; tests should be run only after approval. For a visible browser, run `npx playwright test --headed` directly from the project directory; Playwright starts and builds the app automatically.

An additional opt-in `@failure-demo` case deliberately fails for reporting practice. It is excluded from normal runs and is not an application defect. See the README for local and manual CI instructions.
