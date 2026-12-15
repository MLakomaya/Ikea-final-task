import { Locator, Page } from '@playwright/test';
import { waitForPage } from '../utils/navigation';

export abstract class BasePage {
  readonly page: Page;
  // Matches both "Accept" (ikea.com, jobs.ikea.com) and "Accept all" (IKEA country stores)
  readonly acceptCookiesButton: Locator;
  // REVIEW #7 DRY (me + AI): getByRole('heading', { level: 1 }) was repeated in 3 page classes.
  // FIXED: defined once here, since every page has exactly one main <h1> heading;
  // each page keeps a meaningful name for it (jobTitle, productTitle, resultsHeading).
  readonly mainHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.acceptCookiesButton = page.getByRole('button', { name: 'Accept' });
    this.mainHeading = page.getByRole('heading', { level: 1 });
  }

  async acceptCookies(): Promise<void> {
    await this.acceptCookiesButton.click();
  }

  // For pages where the cookie banner may or may not appear (depends on region, consent state, timing).
  // Playwright clicks "Accept" automatically whenever the banner shows up before an action or assertion.
  async acceptCookiesWhenShown(): Promise<void> {
    await this.page.addLocatorHandler(this.acceptCookiesButton, async () => {
      await this.acceptCookiesButton.click();
    });
  }

  protected async waitForPage(urlPattern: RegExp): Promise<void> {
    await waitForPage(this.page, urlPattern);
  }
}
