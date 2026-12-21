import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class ProductPage extends BasePage {
  readonly productTitle: Locator;

  constructor(page: Page) {
    super(page);
    // REVIEW #3 Readability (me): unclear what the level-1 heading contains. FIXED: comment added.
    // The page's main heading (<h1>) is the product name, e.g. "BILLY Bookcase, white, 80x28x202 cm"
    this.productTitle = this.mainHeading;
  }
}
