import { HomePage } from '../../pages/corporate/HomePage';
import { CareersPage } from '../../pages/corporate/CareersPage';
import { JobsHomePage } from '../../pages/jobs/JobsHomePage';

type JobsSitePages = {
  homePage: HomePage;
  careersPage: CareersPage;
  jobsHomePage: JobsHomePage;
};

// Shared start of every Jobs scenario: www.ikea.com → Jobs → Explore available jobs → jobs.ikea.com.
// Used by the beforeEach of each Jobs spec file, so the steps are written in one place.
export async function openJobsSite({ homePage, careersPage, jobsHomePage }: JobsSitePages): Promise<void> {
  await homePage.open();
  await homePage.goToJobs();
  await careersPage.exploreAvailableJobs();
  // Required, not only to close the banner: the Save buttons are shown only after cookies are accepted
  await jobsHomePage.acceptCookies();
}
