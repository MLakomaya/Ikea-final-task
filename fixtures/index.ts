// Single import point for tests: `import { test, expect } from '../../fixtures';`
import { test as base } from '@playwright/test';
import { HomePage } from '../pages/corporate/HomePage';
import { CareersPage } from '../pages/corporate/CareersPage';
import { JobsHomePage } from '../pages/jobs/JobsHomePage';
import { JobSearchResultsPage } from '../pages/jobs/JobSearchResultsPage';
import { JobDetailsPage } from '../pages/jobs/JobDetailsPage';
import { StoreHomePage } from '../pages/store/StoreHomePage';
import { ProductSearchResultsPage } from '../pages/store/ProductSearchResultsPage';
import { ProductPage } from '../pages/store/ProductPage';

type PageFixtures = {
  // www.ikea.com
  homePage: HomePage;
  careersPage: CareersPage;
  // jobs.ikea.com
  jobsHomePage: JobsHomePage;
  jobSearchResultsPage: JobSearchResultsPage;
  jobDetailsPage: JobDetailsPage;
  // UK store
  storeHomePage: StoreHomePage;
  productSearchResultsPage: ProductSearchResultsPage;
  productPage: ProductPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  careersPage: async ({ page }, use) => {
    await use(new CareersPage(page));
  },
  jobsHomePage: async ({ page }, use) => {
    await use(new JobsHomePage(page));
  },
  jobSearchResultsPage: async ({ page }, use) => {
    await use(new JobSearchResultsPage(page));
  },
  jobDetailsPage: async ({ page }, use) => {
    await use(new JobDetailsPage(page));
  },
  storeHomePage: async ({ page }, use) => {
    await use(new StoreHomePage(page));
  },
  productSearchResultsPage: async ({ page }, use) => {
    await use(new ProductSearchResultsPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
});

export { expect } from '@playwright/test';
