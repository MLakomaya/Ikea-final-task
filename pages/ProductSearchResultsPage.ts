import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { URL_PATTERNS } from '../constants';

export class ProductSearchResultsPage extends BasePage {
  readonly resultsHeading: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    // e.g. '149 items for "billy"' or 'There are no results for "xyz"'
    this.resultsHeading = page.getByRole('heading', { level: 1 });
    this.productCards = page.getByTestId('plp-product-card');
  }

  async openFirstProduct(): Promise<void> {
    await this.productCards.first().getByRole('link').first().click();
    await this.waitForPage(URL_PATTERNS.productPage);
  }
}