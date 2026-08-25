import { AfterAll } from '@cucumber/cucumber';
import * as fs from 'node:fs';
import * as os from 'node:os';

AfterAll(function () {
  const resultsDir = 'allure-results';
  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir, { recursive: true });
  }
  const properties = [
    `Browser=chromium`,
    `BaseURL=https://eventhub.rahulshettyacademy.com/`,
    `NodeVersion=${process.version}`,
    `OS=${os.platform()} ${os.release()}`,
    `Platform=${os.type()}`,
  ].join('\n');
  fs.writeFileSync(`${resultsDir}/environment.properties`, properties, 'utf-8');
});
