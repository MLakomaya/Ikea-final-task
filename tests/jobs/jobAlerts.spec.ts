import { faker } from '@faker-js/faker';
import { test, expect } from '../../fixtures';
import { JOB_ALERT, TEST_EMAIL_DOMAIN } from '../../test-data/jobs';
import { openJobsSite } from './openJobsSite';

test.describe('Job alerts', () => {
  test.beforeEach(async ({ homePage, careersPage, jobsHomePage }) => {
    await openJobsSite({ homePage, careersPage, jobsHomePage });
  });

  test('user can subscribe to job alerts', async ({ jobsHomePage }) => {
    const { jobAlertForm } = jobsHomePage;
    const email = faker.internet.email({ provider: TEST_EMAIL_DOMAIN });

    await test.step('Enter a generated email', async () => {
      await jobAlertForm.enterEmail(email);
    });

    await test.step('Select a category and location, then add the job alert', async () => {
      await jobAlertForm.addJobAlert(JOB_ALERT.category, JOB_ALERT.location);
    });

    await test.step('Sign up and check the confirmation message', async () => {
      await jobAlertForm.signUp();
      // toContainText: the message element also contains its "Close" button
      await expect(jobAlertForm.confirmationMessage).toContainText(JOB_ALERT.successMessage);
    });
  });
});
