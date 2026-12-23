import { Locator, Page } from '@playwright/test';
import { STORE_URL_PATTERNS } from '../../../config/routes';
import { waitForPage } from '../../../utils/navigation';

// REVIEW #1 POM (AI): the generated code put the search field in StoreHomePage, but it is part of the
// store header shown on every store page (home, results, product), not of the home page only.
// FIXED: moved into a header component that store pages compose, like JobsHeaderComponent on the jobs site.
export class StoreHeaderComponent {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchResultsLoadingIndicator: Locator;

  constructor(page: Page) {
    this.page = page;
    // REVIEW #3 Readability (me): unclear why "combobox" and not "textbox". FIXED: comment added.
    // The search field shows suggestions while typing, so the site marks it as role="combobox"
    // (aria-label "Search..."); the regex matches the label without depending on the exact punctuation.
    this.searchInput = page.getByRole('combobox', { name: /Search/ });
    // The results page first shows this text, then JavaScript loads and renders the products.
    // The text exists twice (a visible copy + a screen-reader copy); the whole loading block is removed
    // at once when the results render, so waiting for the first (visible) copy is enough.
    this.searchResultsLoadingIndicator = page.getByText('Loading search results').first();
  }

  async searchFor(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
    await waitForPage(this.page, STORE_URL_PATTERNS.searchResults);
    // The URL changes before the results are rendered; the search is complete when the loading text disappears
    await this.searchResultsLoadingIndicator.waitFor({ state: 'hidden' });
  }
}
