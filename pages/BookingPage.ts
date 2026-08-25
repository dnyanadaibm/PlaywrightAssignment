import { Page, Locator } from '@playwright/test';

export class BookingPage {
  constructor(private readonly page: Page) {}

  /**
   * Adjusts ticket quantity to the requested amount by clicking + or − as needed.
   * Starts from the current count shown in #ticket-count.
   */
  async selectTicketQuantity(quantity: number): Promise<void> {
    const countLocator = this.page.locator('#ticket-count');
    const current = parseInt(await countLocator.textContent() ?? '1', 10);
    const delta = quantity - current;
    if (delta > 0) {
      const plusBtn = this.page.getByRole('button', { name: '+' });
      for (let i = 0; i < delta; i++) {
        await plusBtn.click();
      }
    } else if (delta < 0) {
      const minusBtn = this.page.getByRole('button', { name: '−' });
      for (let i = 0; i < Math.abs(delta); i++) {
        await minusBtn.click();
      }
    }
  }

  async fillCustomerName(name: string): Promise<void> {
    await this.page.locator('#customerName').fill(name);
  }

  async fillCustomerEmail(email: string): Promise<void> {
    await this.page.locator('#customer-email').fill(email);
  }

  async fillPhone(phone: string): Promise<void> {
    await this.page.locator('#phone').fill(phone);
  }

  async confirmBooking(): Promise<void> {
    await this.page.locator('#confirm-booking').click();
  }

  /**
   * Returns the locator for the booking confirmation panel that replaces
   * the form after a successful booking. Contains text "Booking Confirmed!".
   */
  getBookingConfirmation(): Locator {
    return this.page.locator('.text-center.py-6').filter({ hasText: 'Booking Confirmed!' });
  }
}
