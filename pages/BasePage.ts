import { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;
  readonly acceptCookiesButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.acceptCookiesButton = page.getByRole('button', { name: 'Accept' });
  }

  async acceptCookies(): Promise<void> {
    await this.acceptCookiesButton.click();
  }

  // Waits only for the page's HTML, not for every ad/analytics script ("load"), which can hang on this site
  protected async waitForPage(urlPattern: RegExp): Promise<void> {
    await this.page.waitForURL(urlPattern, { waitUntil: 'domcontentloaded' });
  }
}