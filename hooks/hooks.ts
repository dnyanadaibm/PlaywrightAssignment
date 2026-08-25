import { Before, After, ITestCaseHookParameter } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { CustomWorld } from '../support/world';
import * as fs from 'node:fs';
import * as path from 'node:path';

Before(async function (this: CustomWorld) {
  fs.mkdirSync('screenshots', { recursive: true });

  const headless = process.env.HEADED !== 'true';

  this.browser = await chromium.launch({ headless });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  if (scenario.result?.status === 'FAILED') {
    const scenarioName = scenario.pickle.name
      .replace(/[^a-z0-9]/gi, '_')
      .substring(0, 80);
    const timestamp = Date.now();
    const screenshotPath = path.join('screenshots', `${scenarioName}-${timestamp}.png`);

    const screenshot = await this.page.screenshot({ path: screenshotPath, fullPage: true });
    this.attach(screenshot, 'image/png');
  }

  try {
    if (this.context) {
      await this.context.close();
    }
  } catch (_) {
    // ignore close errors so they don't mask test failures
  }

  try {
    if (this.browser) {
      await this.browser.close();
    }
  } catch (_) {
    // ignore close errors so they don't mask test failures
  }
});
