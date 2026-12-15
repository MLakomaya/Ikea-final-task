import { test, expect } from '../fixtures';
import { PRODUCT_SEARCH } from '../constants';

test.describe('Product search', () => {
  test.beforeEach(async ({ storeHomePage }) => {
    await storeHomePage.open();
  });

  test('search by product name shows matching products', async ({ storeHomePage, productSearchResultsPage }) => {
    await test.step('Search for a product by name', async () => {
      await storeHomePage.searchFor(PRODUCT_SEARCH.productName);
    });

    await test.step('Check the results match the search term', async () => {
      await expect(productSearchResultsPage.resultsHeading).toContainText(PRODUCT_SEARCH.productName, { ignoreCase: true });
      await expect(productSearchResultsPage.productCards.first()).toBeVisible();
      await expect(productSearchResultsPage.productCards.first()).toContainText(PRODUCT_SEARCH.productName);
    });
  });

  test('user can open a product from search results', async ({ storeHomePage, productSearchResultsPage, productPage }) => {
    await test.step('Search for a product by name', async () => {
      await storeHomePage.searchFor(PRODUCT_SEARCH.productName);
    });

    await test.step('Open the first product and check its title', async () => {
      await productSearchResultsPage.openFirstProduct();
      await expect(productPage.productTitle).toContainText(PRODUCT_SEARCH.productName);
    });
  });

  test('search with an unknown term shows no results', async ({ storeHomePage, productSearchResultsPage }) => {
    await test.step('Search for a term that matches nothing', async () => {
      await storeHomePage.searchFor(PRODUCT_SEARCH.unknownTerm);
    });

    await test.step('Check the no-results message and that no products are listed', async () => {
      await expect(productSearchResultsPage.resultsHeading).toContainText(PRODUCT_SEARCH.noResultsMessage);
      await expect(productSearchResultsPage.productCards).toHaveCount(0);
    });
  });
});