import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { CORPORATE_ROUTES } from '../../config/routes';

export class HomePage extends BasePage {
  readonly jobsLink: Locator;
  readonly cookieBannerAcceptButton: Locator;

  constructor(page: Page) {
    super(page);
    this.jobsLink = page.getByRole('link', { name: 'Jobs' });
    // Scoped to the www.ikea.com banner, so the handler never clicks the jobs-site banner ("Important System Message"),
    // which the tests accept explicitly because the Save buttons depend on it
    this.cookieBannerAcceptButton = page
      .getByRole('dialog', { name: /in control of your cookies/ })
      .getByRole('button', { name: 'Accept' });
  }

  async open(): Promise<void> {
    await this.acceptCookiesWhenShown(this.cookieBannerAcceptButton);
    await this.page.goto(CORPORATE_ROUTES.home, { waitUntil: 'domcontentloaded' });
  }

  async goToJobs(): Promise<void> {
    await this.jobsLink.click();
  }
}
