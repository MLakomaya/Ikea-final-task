import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { URL_PATTERNS } from '../constants';

export class CareersPage extends BasePage {
  readonly exploreJobsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.exploreJobsLink = page.getByRole('link', { name: 'Explore available jobs' });
  }

  async exploreAvailableJobs(): Promise<void> {
    await this.exploreJobsLink.click();
    await this.page.waitForURL(URL_PATTERNS.jobsSite);
  }
}