import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { URL_PATTERNS } from '../constants';

export class JobsHomePage extends BasePage {
  readonly keywordInput: Locator;
  readonly searchJobsButton: Locator;

  constructor(page: Page) {
    super(page);
    this.keywordInput = page.getByRole('textbox', { name: 'Keyword Search' });
    // The header also has a "Search jobs" button, so scope to the search form group
    this.searchJobsButton = page
      .getByRole('group', { name: 'Search Jobs' })
      .getByRole('button', { name: 'Search jobs' });
  }

  async searchFor(keyword: string): Promise<void> {
    await this.keywordInput.fill(keyword);
    await this.searchJobsButton.click();
    await this.page.waitForURL(URL_PATTERNS.searchResults);
  }
}