import { test, expect } from '../fixtures';
import { JOB_SEARCH } from '../constants';

test.describe('IKEA Jobs', () => {
  test.beforeEach(async ({ homePage, careersPage, jobsHomePage }) => {
    await homePage.open();
    await homePage.acceptCookies();
    await homePage.goToJobs();
    await careersPage.exploreAvailableJobs();
    await jobsHomePage.acceptCookies();
  });

  test('user can search for a job and save it', async ({ jobsHomePage, searchResultsPage, jobDetailsPage }) => {
    let keyword = JOB_SEARCH.primaryKeyword;

    await test.step('Search for a job, falling back to another title if nothing is found', async () => {
      await jobsHomePage.searchFor(keyword);
      if (await searchResultsPage.getResultsCount() === 0) {
        await searchResultsPage.goBack();
        keyword = JOB_SEARCH.fallbackKeyword;
        await jobsHomePage.searchFor(keyword);
      }
    });

    await test.step('Open the first job whose title matches the keyword', async () => {
      await searchResultsPage.openFirstJobWithTitle(keyword);
      await expect(jobDetailsPage.jobTitle).toContainText(keyword, { ignoreCase: true });
    });

    await test.step('Save the job', async () => {
      await jobDetailsPage.saveJob();
      await expect(jobDetailsPage.header.savedJobsButton).toContainText('(1)');
    });

    await test.step('Check the job is listed in Saved jobs', async () => {
      await jobDetailsPage.header.openSavedJobs();
      await expect(jobDetailsPage.header.savedJobTitles).toHaveCount(1);
      await expect(jobDetailsPage.header.savedJobTitles.first()).toContainText(keyword, { ignoreCase: true });
    });
  });
});