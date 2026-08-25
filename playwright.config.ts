import { defineConfig } from '@playwright/test';

/**
 * Playwright browser configuration used by the Cucumber-BDD runner.
 *
 * NOTE: This project uses Cucumber-JS as its test runner (see cucumber.js).
 * The `playwright test` runner is NOT used. This file exists solely to
 * configure shared browser/context defaults consumed by @playwright/test
 * APIs (chromium.launch, BrowserContext, Page) inside the BDD hooks and
 * step definitions.
 *
 * See https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  use: {
    /* Base URL — used with page.goto('/path') calls */
    baseURL: 'https://eventhub.rahulshettyacademy.com/',

    /* Capture trace on first retry for debugging failures */
    trace: 'on-first-retry',

    /* Capture screenshot on failure */
    screenshot: 'only-on-failure',

    /* Viewport used when launching the browser context */
    viewport: { width: 1280, height: 720 },
  },
});
