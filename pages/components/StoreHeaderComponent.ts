import { Locator, Page } from '@playwright/test';
import { URL_PATTERNS } from '../../constants';
import { waitForPage } from '../../utils/navigation';

// REVIEW #1 POM (AI): the generated code put the search field in StoreHomePage, but it is part of the
// store header shown on every store page (home, results, product), not of the home page only.
// FIXED: moved into a header component that store pages compose, like JobsHeaderComponent on the jobs site.
export class StoreHeaderComponent {
  readonly page: Page;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    // REVIEW #3 Readability (me): unclear why "combobox" and not "textbox". FIXED: comment added.
    // The search field shows suggestions while typing, so the site marks it as role="combobox"
    // (aria-label "Search..."); the regex matches the label without depending on the exact punctuation.
    this.searchInput = page.getByRole('combobox', { name: /Search/ });
  }

  async searchFor(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
    await waitForPage(this.page, URL_PATTERNS.productSearchResults);
  }
}
