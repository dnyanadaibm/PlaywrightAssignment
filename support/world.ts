import { setWorldConstructor, setDefaultTimeout, World } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';

// Default is 5000ms — increase to 30s to allow for page loads and toast appearances.
setDefaultTimeout(30_000);

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
}

setWorldConstructor(CustomWorld);
