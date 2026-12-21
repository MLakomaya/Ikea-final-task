import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { JOBS_URL_PATTERNS } from '../../config/routes';

export class CareersPage extends BasePage {
  readonly exploreJobsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.exploreJobsLink = page.getByRole('link', { name: 'Explore available jobs' });
  }

  async exploreAvailableJobs(): Promise<void> {
    await this.exploreJobsLink.click();
    await this.waitForPage(JOBS_URL_PATTERNS.site);
  }
}
