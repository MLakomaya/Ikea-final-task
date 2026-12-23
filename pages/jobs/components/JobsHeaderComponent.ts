import { Locator, Page } from '@playwright/test';

export class JobsHeaderComponent {
  readonly savedJobsButton: Locator;
  readonly savedJobTitles: Locator;

  constructor(page: Page) {
    this.savedJobsButton = page.getByRole('button', { name: /Saved jobs/ });
    // The "Saved jobs" drop-down has no role or label (and the button has no aria-controls), so its job links
    // cannot be scoped with a role locator; the class names the element's purpose, not its styling
    this.savedJobTitles = page.locator('.saved-jobs-dropdown__jobtitle');
  }

  async openSavedJobs(): Promise<void> {
    await this.savedJobsButton.click();
  }
}
