import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { JobsHeaderComponent } from './components/JobsHeaderComponent';

export class JobDetailsPage extends BasePage {
  readonly header: JobsHeaderComponent;
  readonly jobTitle: Locator;
  readonly saveJobButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new JobsHeaderComponent(page);
    this.jobTitle = this.mainHeading;
    // The page shows two identical "Save Job" buttons (banner + description); both save the same job
    this.saveJobButton = page.getByRole('button', { name: 'Save Job' }).first();
  }

  async saveJob(): Promise<void> {
    // When a job page opens, the site refreshes the "Saved jobs" counter with several background requests.
    // A click during that refresh is overwritten by the stale "(0)", so wait until the page's network is quiet.
    // networkidle is normally discouraged; here there is no visible element that signals the refresh is done.
    // eslint-disable-next-line playwright/no-networkidle -- deliberate, see the comment above
    await this.page.waitForLoadState('networkidle');
    await this.saveJobButton.click();
  }
}
