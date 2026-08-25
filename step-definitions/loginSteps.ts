import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { TestData } from '../test-data/testData';

Given('User launches EventHub application', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.navigateTo(TestData.baseUrl);
});

When('User logs in with valid credentials', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.enterEmail(TestData.email);
  await loginPage.enterPassword(TestData.password);
  await loginPage.clickLogin();
});

Then('User should be on the home page', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  const loggedIn = await homePage.isLoggedIn();
  expect(loggedIn).toBe(true);
});
