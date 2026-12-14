import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { URL_PATTERNS } from '../constants';

export class SearchResultsPage extends BasePage {
  readonly resultsHeading: Locator;
  readonly jobTitles: Locator;

  constructor(page: Page) {
    super(page);
    // e.g. "360 results for manager"
    this.resultsHeading = page.getByRole('heading', { level: 1, name: /results for/ });
    this.jobTitles = page.locator('.job-list__title');
  }

  async getResultsCount(): Promise<number> {
    const headingText = await this.resultsHeading.innerText();
    return parseInt(headingText, 10);
  }

  async openFirstJobWithTitle(keyword: string): Promise<void> {
    await this.jobTitles.filter({ hasText: new RegExp(keyword, 'i') }).first().click();
    await this.page.waitForURL(URL_PATTERNS.jobDetails);
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }
}
