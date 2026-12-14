import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { JobsHeaderComponent } from './components/JobsHeaderComponent';

export class JobDetailsPage extends BasePage {
  readonly header: JobsHeaderComponent;
  readonly jobTitle: Locator;
  readonly saveJobButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new JobsHeaderComponent(page);
    this.jobTitle = page.getByRole('heading', { level: 1 });
    // The page shows two identical "Save Job" buttons (banner + description); both save the same job
    this.saveJobButton = page.getByRole('button', { name: 'Save Job' }).first();
  }

  async saveJob(): Promise<void> {
    await this.saveJobButton.click();
  }
}