import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { PRODUCT_SEARCH, URL_PATTERNS } from '../constants';

export class StoreHomePage extends BasePage {
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByRole('combobox', { name: /Search/ });
  }

  async open(): Promise<void> {
    await this.page.goto(PRODUCT_SEARCH.storePath);
  }

  async searchFor(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
    await this.waitForPage(URL_PATTERNS.productSearchResults);
  }
}