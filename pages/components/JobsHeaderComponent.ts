import { Locator, Page } from '@playwright/test';

export class JobsHeaderComponent {
  readonly savedJobsButton: Locator;
  readonly savedJobTitles: Locator;

  constructor(page: Page) {
    this.savedJobsButton = page.getByRole('button', { name: /Saved jobs/ });
    this.savedJobTitles = page.locator('.saved-jobs-dropdown__jobtitle');
  }

  async openSavedJobs(): Promise<void> {
    await this.savedJobsButton.click();
  }
}