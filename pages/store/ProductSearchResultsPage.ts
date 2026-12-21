import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { STORE_URL_PATTERNS } from '../../config/routes';

export class ProductSearchResultsPage extends BasePage {
  readonly resultsHeading: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    // e.g. '149 items for "billy"' or 'There are no results for "xyz"'
    this.resultsHeading = this.mainHeading;
    // data-testid is added by the site specifically for tests, so it is the most stable locator available
    this.productCards = page.getByTestId('plp-product-card');
  }

  async openFirstProduct(): Promise<void> {
    // REVIEW #5 Locators (AI): each card has two links (image and name), both to the same product page;
    // the generated code took .first() without saying so. FIXED: comment added (the image link is used).
    await this.productCards.first().getByRole('link').first().click();
    await this.waitForPage(STORE_URL_PATTERNS.productPage);
  }
}
