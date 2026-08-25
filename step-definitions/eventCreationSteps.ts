import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { HomePage } from '../pages/HomePage';
import { EventCreationPage } from '../pages/EventCreationPage';
import { TestData } from '../test-data/testData';

When('User creates a new event with unique event details', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.clickCreateEvent();

  const eventCreationPage = new EventCreationPage(this.page);
  await eventCreationPage.fillEventName(TestData.eventName);
  await eventCreationPage.selectCategory(TestData.eventCategory);
  await eventCreationPage.fillCity(TestData.eventCity);
  await eventCreationPage.fillVenue(TestData.eventVenue);
  await eventCreationPage.selectDate(TestData.eventDate);
  await eventCreationPage.fillPrice(TestData.eventPrice);
  await eventCreationPage.fillTotalSeats(TestData.eventSeats);
  await eventCreationPage.uploadBanner(TestData.bannerImageUrl);
  await eventCreationPage.saveEvent();
});

Then('The event should be created successfully', async function (this: CustomWorld) {
  const eventCreationPage = new EventCreationPage(this.page);
  await expect(eventCreationPage.getSuccessMessage()).toBeVisible();
});
