# Intent

## Purpose

Practice the QualityFlow QA Agent's staged workflow against a small, synthetic online-store GUI. Unlike the service-only Payment Notification demo, this project has browser pages that Playwright can display in headed mode.

## Practice objective

Inspect the existing app and its rules, review the eight preconfigured UI cases, then execute only after explicit approval. Choose headed mode to watch Chromium drive the login, cart, and mock-checkout flow. Report actual browser evidence and coverage gaps.

## Non-goals

- This is not a real storefront, identity service, or payment application.
- Do not connect to external systems or use real customer, account, or payment data.
- Do not assume the previous source-project test run proves a copied project's current status.
- Do not repair or extend tests without approval. The historical resolved locator issue is recorded in `defect.md`.
