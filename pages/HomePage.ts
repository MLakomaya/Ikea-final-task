import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly jobsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.jobsLink = page.getByRole('link', { name: 'Jobs' });
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async goToJobs(): Promise<void> {
    await this.jobsLink.click();
  }
}