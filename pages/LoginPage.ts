import { Page, Locator } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async enterEmail(email: string): Promise<void> {
    await this.page.locator('#email').fill(email);
  }

  async enterPassword(password: string): Promise<void> {
    await this.page.locator('#password').fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.page.locator('#login-btn').click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Returns a locator for the element that is only visible after a successful login.
   * The nav email display (#user-email-display) is injected after authentication.
   */
  getLoggedInIndicator(): Locator {
    return this.page.locator('#user-email-display');
  }
}
