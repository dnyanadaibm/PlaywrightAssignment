import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { HomePage } from '../pages/HomePage';
import { EventDetailsPage } from '../pages/EventDetailsPage';
import { BookingPage } from '../pages/BookingPage';
import { TestData } from '../test-data/testData';

When('User searches for the created event on the home page', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.searchEvent(TestData.eventName);
});

When('User opens the event details page', async function (this: CustomWorld) {
  const homePage = new HomePage(this.page);
  await homePage.openEventByName(TestData.eventName);
});

When('User clicks Book Now', async function (this: CustomWorld) {
  const eventDetailsPage = new EventDetailsPage(this.page);
  await eventDetailsPage.clickBookNow();
});

When('User selects ticket quantity and confirms booking', async function (this: CustomWorld) {
  const bookingPage = new BookingPage(this.page);
  await bookingPage.selectTicketQuantity(TestData.ticketQuantity);
  await bookingPage.fillCustomerName(TestData.customerName);
  await bookingPage.fillCustomerEmail(TestData.email);
  await bookingPage.fillPhone(TestData.customerPhone);
  await bookingPage.confirmBooking();
});

Then('The booking should be confirmed successfully', async function (this: CustomWorld) {
  const bookingPage = new BookingPage(this.page);
  await expect(bookingPage.getBookingConfirmation()).toBeVisible();
});
