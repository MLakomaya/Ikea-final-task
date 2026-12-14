import { test as base } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { CareersPage } from './pages/CareersPage';
import { JobsHomePage } from './pages/JobsHomePage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { JobDetailsPage } from './pages/JobDetailsPage';

type PageFixtures = {
  homePage: HomePage;
  careersPage: CareersPage;
  jobsHomePage: JobsHomePage;
  searchResultsPage: SearchResultsPage;
  jobDetailsPage: JobDetailsPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => { await use(new HomePage(page)); },
  careersPage: async ({ page }, use) => { await use(new CareersPage(page)); },
  jobsHomePage: async ({ page }, use) => { await use(new JobsHomePage(page)); },
  searchResultsPage: async ({ page }, use) => { await use(new SearchResultsPage(page)); },
  jobDetailsPage: async ({ page }, use) => { await use(new JobDetailsPage(page)); },
});

export { expect } from '@playwright/test';