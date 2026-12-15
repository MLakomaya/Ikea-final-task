import { faker } from '@faker-js/faker';
import { test, expect } from '../fixtures';
import { JOB_ALERT, JOB_SEARCH, TEST_EMAIL_DOMAIN } from '../constants';

test.describe('IKEA Jobs', () => {
  test.beforeEach(async ({ homePage, careersPage, jobsHomePage }) => {
    await homePage.open();
    await homePage.acceptCookies();
    await homePage.goToJobs();
    await careersPage.exploreAvailableJobs();
    // Required, not only to close the banner: the Save buttons are shown only after cookies are accepted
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
    test('user can subscribe to job alerts', async ({ jobsHomePage }) => {
    const email = faker.internet.email({ provider: TEST_EMAIL_DOMAIN });

    await test.step('Enter a generated email', async () => {
      await jobsHomePage.enterSubscriptionEmail(email);
    });

    await test.step('Select a category and location, then add the job alert', async () => {
      await jobsHomePage.addJobAlert(JOB_ALERT.category, JOB_ALERT.location);
    });

    await test.step('Sign up and check the confirmation message', async () => {
      await jobsHomePage.signUp();
      await expect(jobsHomePage.subscriptionSuccessMessage).toBeVisible();
    });
  });
});