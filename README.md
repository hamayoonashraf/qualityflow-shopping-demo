# QualityFlow Mini Online Store GUI Practice Demo

This fictional local-only TypeScript store is a browser-based practice project. It has a synthetic demo login, one seeded product, a cart, mock checkout, and eight Playwright UI tests. It does not process real payments or connect to external services.

## Contents

- `demo-brief.md`: workflow, product rules, test scope, and limitations.
- `intent.md` and `directive.md`: practice objective and stage expectations.
- `index.html`, `styles.css`, `src/app.ts`, and `server.ts`: local browser application.
- `pages/` and `tests/store.spec.ts`: TypeScript Page Objects and eight preconfigured browser UI cases.
- `tests/testcases.md`: step-by-step descriptions of the existing cases, including the optional intentional failure.
- `tsconfig.json`: TypeScript build configuration; generated JavaScript is written to `dist/`.
- `defect.md` and `failure-evidence/`: historical evidence of a resolved test-locator issue from the source project; not a seeded app defect or a fresh run result.
- [demo-shopping-website Workflow.md](<demo-shopping-website Workflow.md>): app flow, project components, and QA stages.

## Synthetic demo login

- Email: `demo@qualityflow.test`
- Password: `DemoOnly123!`

The checkout uses fabricated details and the synthetic test card displayed in the UI.

## Use with QualityFlow QA Agent

1. Select **Start a hands-on demo Mini Online Store GUI project** from `/qahelp`, or invoke `/qademoshopping`.
2. Choose a new destination outside the QualityFlow QA Agent repository. The agent asks approval before copying or registering it.
3. Review the copied app, rules, and existing tests. The eight behavior cases are already present; approve any test changes and execution separately.
4. Choose **Headed** at the Execute stage to watch Playwright control the browser. The suite uses actual browser pages; it is not service-only.

The bundled source remains unchanged. Do not use real credentials, customer details, or payment information.

## Run locally

Requires Node.js 20 or later. From the project directory:

```powershell
npm ci
npx playwright install chromium
npm run build
npx playwright test --headed
```

`npm start` builds the TypeScript and serves the app at `http://127.0.0.1:4173`; the Playwright configuration starts it automatically for tests. The direct Playwright command runs Chromium tests in headed mode; `npm test` runs them headlessly by default. The HTML report is written under `playwright-report/`. The `dist/` directory is generated and need not be copied with the template.

## Optional intentional failure demonstration

The normal suite excludes `tests/failure-demo.spec.ts`. This separate browser test deliberately asserts incorrect cart text to demonstrate a failure report. It is not an application defect; see `DEMO-001` in `defect.md`.

To run it locally in PowerShell, use:

```powershell
$env:QUALITYFLOW_FAILURE_DEMO = '1'
try { npx playwright test --grep '@failure-demo' } finally { Remove-Item Env:\QUALITYFLOW_FAILURE_DEMO }
```

The command is expected to fail. For CI, after the workflow is pushed to the default branch, open **Actions > Shopping demo CI > Run workflow**, select `failure_demo`, and run it. That manual run intentionally fails and uploads available results; normal pushes and pull requests continue to run only the eight normal tests. GitHub Actions access and artifact settings apply.
