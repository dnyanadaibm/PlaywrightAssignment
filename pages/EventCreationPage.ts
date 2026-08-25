import { Page, Locator } from '@playwright/test';

export class EventCreationPage {
  constructor(private readonly page: Page) {}

  async fillEventName(name: string): Promise<void> {
    await this.page.locator('#event-title-input').fill(name);
  }

  /**
   * Selects a category from the dropdown.
   * Valid values: 'Conference' | 'Concert' | 'Sports' | 'Workshop' | 'Festival'
   */
  async selectCategory(category: string): Promise<void> {
    await this.page.locator('#category').selectOption(category);
  }

  async fillCity(city: string): Promise<void> {
    await this.page.locator('#city').fill(city);
  }

  async fillVenue(venue: string): Promise<void> {
    await this.page.locator('#venue').fill(venue);
  }

  /**
   * Fills the datetime-local input.
   * @param dateTime — ISO-like string accepted by datetime-local: 'YYYY-MM-DDTHH:mm'
   */
  async selectDate(dateTime: string): Promise<void> {
    await this.page.locator('[id="event-date-&-time"]').fill(dateTime);
  }

  async fillPrice(price: string): Promise<void> {
    await this.page.locator('[id="price-($)"]').fill(price);
  }

  async fillTotalSeats(seats: string): Promise<void> {
    await this.page.locator('#total-seats').fill(seats);
  }

  /**
   * Fills the optional image URL field.
   */
  async uploadBanner(imageUrl: string): Promise<void> {
    await this.page.locator('[id="image-url-(optional)"]').fill(imageUrl);
  }

  async saveEvent(): Promise<void> {
    await this.page.locator('#add-event-btn').click();
  }

  /**
   * Returns the locator for the success toast that appears after an event
   * is created. The toast renders inside a fixed overlay with text "Event created!".
   */
  getSuccessMessage(): Locator {
    return this.page.locator('.pointer-events-auto').filter({ hasText: 'Event created!' });
  }
}
