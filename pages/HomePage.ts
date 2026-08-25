import { Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  /**
   * Navigates to the admin events page where the "Add New Event" form lives.
   * The nav "Admin" dropdown leads to /admin/events.
   */
  async clickCreateEvent(): Promise<void> {
    await this.page.goto('https://eventhub.rahulshettyacademy.com/admin/events');
  }

  /**
   * Types a search term into the search box on the /events listing page.
   * Navigates there first if not already on that page.
   */
  async searchEvent(name: string): Promise<void> {
    await this.page.goto('https://eventhub.rahulshettyacademy.com/events');
    await this.page.getByPlaceholder('Search events, venues…').fill(name);
  }

  /**
   * Clicks the event card link that matches the given event name,
   * opening the event details / booking page.
   */
  async openEventByName(name: string): Promise<void> {
    await this.page.getByRole('link', { name, exact: false }).first().click();
  }

  /**
   * Returns true when the #nav-home element is present, indicating the user
   * is authenticated and on a post-login page.
   */
  async isLoggedIn(): Promise<boolean> {
    return this.page.locator('#nav-home').isVisible();
  }
}
