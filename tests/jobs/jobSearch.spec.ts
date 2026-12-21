import { test, expect } from '../../fixtures';
import { JOB_SEARCH } from '../../test-data/jobs';
import { openJobsSite } from './openJobsSite';

test.describe('Job search', () => {
  test.beforeEach(async ({ homePage, careersPage, jobsHomePage }) => {
    await openJobsSite({ homePage, careersPage, jobsHomePage });
  });

  test('user can search for a job and save it', async ({ jobsHomePage, jobSearchResultsPage, jobDetailsPage }) => {
    let keyword = JOB_SEARCH.primaryKeyword;
    let openedJobTitle = '';

    await test.step('Search for a job, falling back to another title if nothing is found', async () => {
      await jobsHomePage.searchFor(keyword);
      // eslint-disable-next-line playwright/no-conditional-in-test -- the fallback search is required by the scenario (step 6)
      if ((await jobSearchResultsPage.getResultsCount()) === 0) {
        await jobSearchResultsPage.goBack();
        keyword = JOB_SEARCH.fallbackKeyword;
        await jobsHomePage.searchFor(keyword);
      }
    });

    await test.step('Open the first job whose title matches the keyword', async () => {
      await jobSearchResultsPage.openFirstJobWithTitle(keyword);
      await expect(jobDetailsPage.jobTitle).toContainText(keyword, { ignoreCase: true });
      openedJobTitle = await jobDetailsPage.jobTitle.innerText();
    });

    await test.step('Save the job', async () => {
      await jobDetailsPage.saveJob();
      await expect(jobDetailsPage.header.savedJobsButton).toContainText('(1)');
    });

    await test.step('Check the job is listed in Saved jobs', async () => {
      await jobDetailsPage.header.openSavedJobs();
      await expect(jobDetailsPage.header.savedJobTitles).toHaveCount(1);
      await expect(jobDetailsPage.header.savedJobTitles.first()).toHaveText(openedJobTitle);
    });
  });
});
