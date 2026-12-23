import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { JOBS_URL_PATTERNS } from '../../config/routes';

export class JobSearchResultsPage extends BasePage {
  readonly resultsHeading: Locator;
  readonly jobTitles: Locator;

  constructor(page: Page) {
    super(page);
    // e.g. "360 results for manager"
    this.resultsHeading = page.getByRole('heading', { level: 1, name: /results for/ });
    // Each result is a link whose accessible name joins title, location, category and job type
    // (e.g. "Store Manager Poznan, Greater Poland People & HR Full time"). The title alone has no role or label,
    // so it is found by its class, to match the keyword against the title only
    this.jobTitles = page.locator('.job-list__title');
  }

  async getResultsCount(): Promise<number> {
    const headingText = await this.resultsHeading.innerText();
    return parseInt(headingText, 10);
  }

  async openFirstJobWithTitle(keyword: string): Promise<void> {
    await this.jobTitles
      .filter({ hasText: new RegExp(keyword, 'i') })
      .first()
      .click();
    await this.waitForPage(JOBS_URL_PATTERNS.jobDetails);
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }
}
