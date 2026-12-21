// Scenario 3: AI-generated test (original version: commit 9d43b1e), reviewed and fixed.
// Review comments are marked "REVIEW #<point>"; "(me)" = my own review, "(AI)" = AI review.
// Full comparison of both reviews: REVIEW.md
import { test, expect } from '../../fixtures';
import { PRODUCT_SEARCH } from '../../test-data/products';

test.describe('Product search', () => {
  test.beforeEach(async ({ storeHomePage }) => {
    await storeHomePage.open();
  });

  // REVIEW #4 Naming (AI): test names mixed two styles ("search by product name shows ..." vs "user can ...").
  // FIXED: all names now describe user behaviour, matching the Jobs tests ("user can ...", "user sees ...").
  test('user can find products by name', async ({ storeHomePage, productSearchResultsPage }) => {
    await test.step('Search for a product by name', async () => {
      await storeHomePage.header.searchFor(PRODUCT_SEARCH.productName);
    });

    await test.step('Check the top results match the search term', async () => {
      // The heading only proves the site echoes the search term back ('149 items for "billy"')
      await expect(productSearchResultsPage.resultsHeading).toContainText(PRODUCT_SEARCH.productName, {
        ignoreCase: true,
      });

      // REVIEW #6 Assertions (AI): the generated code ran toBeVisible() and then toContainText() on the same
      // card; toContainText() already waits for the element, so toBeVisible() was redundant. It also checked
      // relevance on the first card only. FIXED: redundant assertion removed; the top N results are checked.
      for (let index = 0; index < PRODUCT_SEARCH.topResultsToCheck; index++) {
        await expect(productSearchResultsPage.productCards.nth(index)).toContainText(PRODUCT_SEARCH.productName);
      }
    });
  });

  // REVIEW #7 DRY (AI): this test repeats the search step of the test above.
  // KEPT on purpose: each test must be able to run on its own, so it cannot rely on another test's state.
  test('user can open a product from search results', async ({
    storeHomePage,
    productSearchResultsPage,
    productPage,
  }) => {
    await test.step('Search for a product by name', async () => {
      await storeHomePage.header.searchFor(PRODUCT_SEARCH.productName);
    });

    await test.step('Open the first product and check its title', async () => {
      await productSearchResultsPage.openFirstProduct();
      await expect(productPage.productTitle).toContainText(PRODUCT_SEARCH.productName);
    });
  });

  test('user sees a no-results message for an unknown search term', async ({
    storeHomePage,
    productSearchResultsPage,
  }) => {
    await test.step('Search for a term that matches nothing', async () => {
      await storeHomePage.header.searchFor(PRODUCT_SEARCH.unknownTerm);
    });

    await test.step('Check the no-results message and that no products are listed', async () => {
      await expect(productSearchResultsPage.resultsHeading).toContainText(PRODUCT_SEARCH.noResultsMessage);
      await expect(productSearchResultsPage.productCards).toHaveCount(0);
    });
  });
});
