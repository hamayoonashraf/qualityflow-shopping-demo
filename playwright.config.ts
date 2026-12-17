import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  grepInvert: process.env.QUALITYFLOW_FAILURE_DEMO === '1' ? undefined : /@failure-demo/,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    browserName: 'chromium',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm start',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: true,
  },
});
