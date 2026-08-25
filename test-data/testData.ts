// Credentials are loaded from (in order of precedence):
//   1. Environment variables — set by GitHub Actions from Repository Secrets (CI)
//   2. A local .env file — for running tests on a developer machine
//
// GitHub Secrets setup (CI):
//   Settings → Secrets and Variables → Actions → New repository secret
//   EVENTHUB_USERNAME — EventHub login email
//   EVENTHUB_PASSWORD — EventHub login password
//
// Local setup: copy .env.example to .env and fill in your credentials.
import 'dotenv/config';

if (!process.env.EVENTHUB_USERNAME || !process.env.EVENTHUB_PASSWORD) {
  throw new Error(
    '[TestData] Missing credentials.\n' +
    '  Local: copy .env.example to .env and set EVENTHUB_USERNAME / EVENTHUB_PASSWORD.\n' +
    '  CI: add them as GitHub Repository Secrets\n' +
    '      (Settings → Secrets and Variables → Actions → New repository secret)'
  );
}

// eventName is computed once per module import so it remains consistent
// across all step-definition files within the same test run.
const eventName = `Automation_Event_${Date.now()}`;

// Always one year from today so the form's "must be a future date" validation passes.
const futureDate = new Date();
futureDate.setFullYear(futureDate.getFullYear() + 1);
const eventDate = futureDate.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm

export const TestData = {
  baseUrl: 'https://eventhub.rahulshettyacademy.com/',

  // Credentials — sourced from GitHub Secrets, injected as env vars by the workflow.
  email: process.env.EVENTHUB_USERNAME,
  password: process.env.EVENTHUB_PASSWORD,

  // Event creation fields
  eventName,
  /** Valid categories accepted by the EventHub dropdown */
  eventCategory: 'Concert',
  eventCity: 'Mumbai',
  eventVenue: 'Test Venue',
  /** datetime-local format: YYYY-MM-DDTHH:mm — computed as 1 year from today */
  eventDate,
  eventPrice: '100',
  eventSeats: '50',
  /** Publicly accessible placeholder image used for the banner URL field */
  bannerImageUrl: 'https://picsum.photos/800/400',

  // Booking fields
  ticketQuantity: 1,
  customerName: 'Test User',
  customerEmail: process.env.EVENTHUB_USERNAME || '',
  customerPhone: '9876543210',
};
