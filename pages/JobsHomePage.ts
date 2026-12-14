import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { JOB_ALERT, URL_PATTERNS } from '../constants';

type JobAlertLocation = {
  searchText: string;
  suggestion: string;
};

export class JobsHomePage extends BasePage {
  // Keyword search
  readonly keywordInput: Locator;
  readonly searchJobsButton: Locator;

  // Job alert subscription
  readonly emailInput: Locator;
  readonly categorySelect: Locator;
  readonly locationInput: Locator;
  readonly addJobAlertButton: Locator;
  readonly signUpButton: Locator;
  readonly subscriptionSuccessMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.keywordInput = page.getByRole('textbox', { name: 'Keyword Search' });
    // The header also has a "Search jobs" button, so scope to the search form group
    this.searchJobsButton = page
      .getByRole('group', { name: 'Search Jobs' })
      .getByRole('button', { name: 'Search jobs' });

    this.emailInput = page.getByRole('textbox', { name: 'Email', exact: true });
    this.categorySelect = page.getByLabel('Category');
    this.locationInput = page.getByRole('combobox', { name: /^Location/ });
    this.addJobAlertButton = page.getByRole('button', { name: 'Add Job Alert' });
    this.signUpButton = page.getByRole('button', { name: 'Sign Up' });
    this.subscriptionSuccessMessage = page.getByText(JOB_ALERT.successMessage);
  }

  async searchFor(keyword: string): Promise<void> {
    await this.keywordInput.fill(keyword);
    await this.searchJobsButton.click();
    await this.page.waitForURL(URL_PATTERNS.searchResults);
  }

  async enterSubscriptionEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async addJobAlert(category: string, location: JobAlertLocation): Promise<void> {
    await this.categorySelect.selectOption({ label: category });
       // Autocomplete reacts to key presses: fill() sets the value without them, so no suggestions appear
    await this.locationInput.pressSequentially(location.searchText);
    await this.page.getByRole('link', { name: location.suggestion }).click();
    await this.addJobAlertButton.click();
  }

  async signUp(): Promise<void> {
    await this.signUpButton.click();
  }
}