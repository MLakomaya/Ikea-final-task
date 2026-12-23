import { Locator, Page } from '@playwright/test';

export type JobAlertLocation = {
  searchText: string;
  suggestion: string;
};

// The "Get job alerts" subscription form on the jobs site.
// It only performs actions and exposes elements; expected texts (e.g. the confirmation) are checked in tests.
export class JobAlertFormComponent {
  readonly page: Page;
  readonly form: Locator;
  readonly emailInput: Locator;
  readonly categorySelect: Locator;
  readonly locationInput: Locator;
  readonly addJobAlertButton: Locator;
  readonly signUpButton: Locator;
  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // The form has no accessible name, so getByRole('form') does not find it; it is identified by its heading
    this.form = page.locator('form').filter({ has: page.getByRole('heading', { name: 'Get job alerts' }) });
    // exact: the form also has a hidden "Confirm Email" field
    this.emailInput = this.form.getByRole('textbox', { name: 'Email', exact: true });
    this.categorySelect = this.form.getByLabel('Category');
    this.locationInput = this.form.getByRole('combobox', { name: /^Location/ });
    this.addJobAlertButton = this.form.getByRole('button', { name: 'Add Job Alert' });
    this.signUpButton = this.form.getByRole('button', { name: 'Sign Up' });
    // Shown inside the form after submitting; it has no accessible role, so it is found by its class
    this.confirmationMessage = this.form.locator('.form-message');
  }

  async enterEmail(email: string): Promise<void> {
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
