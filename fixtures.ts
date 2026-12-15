import { test as base } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { CareersPage } from './pages/CareersPage';
import { JobsHomePage } from './pages/JobsHomePage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { JobDetailsPage } from './pages/JobDetailsPage';
import { StoreHomePage } from './pages/StoreHomePage';
import { ProductSearchResultsPage } from './pages/ProductSearchResultsPage';
import { ProductPage } from './pages/ProductPage';

type PageFixtures = {
  homePage: HomePage;
  careersPage: CareersPage;
  jobsHomePage: JobsHomePage;
  searchResultsPage: SearchResultsPage;
  jobDetailsPage: JobDetailsPage;
  storeHomePage: StoreHomePage;
  productSearchResultsPage: ProductSearchResultsPage;
  productPage: ProductPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => { await use(new HomePage(page)); },
  careersPage: async ({ page }, use) => { await use(new CareersPage(page)); },
  jobsHomePage: async ({ page }, use) => { await use(new JobsHomePage(page)); },
  searchResultsPage: async ({ page }, use) => { await use(new SearchResultsPage(page)); },
  jobDetailsPage: async ({ page }, use) => { await use(new JobDetailsPage(page)); },
  storeHomePage: async ({ page }, use) => { await use(new StoreHomePage(page)); },
  productSearchResultsPage: async ({ page }, use) => { await use(new ProductSearchResultsPage(page)); },
  productPage: async ({ page }, use) => { await use(new ProductPage(page)); },
});

export { expect } from '@playwright/test';