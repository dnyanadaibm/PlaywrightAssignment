import { Page, Locator } from '@playwright/test';

export class EventDetailsPage {
  constructor(private readonly page: Page) {}

  /**
   * Returns the locator for the event title heading on the details page.
   * Callers can assert `.toBeVisible()` or `.toHaveText(name)` against it.
   */
  getEventTitle(): Locator {
    return this.page.locator('h1').first();
  }

  /**
   * The event details page embeds the booking form directly.
   * The "Book Tickets" section is always visible; this scrolls to it and
   * returns focus so the BookingPage object can interact with the form.
   */
  async clickBookNow(): Promise<void> {
    // The Book Tickets heading is on the same page — scroll it into view
    await this.page.locator('h2', { hasText: 'Book Tickets' }).scrollIntoViewIfNeeded();
  }
}
