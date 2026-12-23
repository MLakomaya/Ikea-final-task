import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { JobAlertFormComponent } from './components/JobAlertFormComponent';
import { JOBS_URL_PATTERNS } from '../../config/routes';

export class JobsHomePage extends BasePage {
  readonly keywordInput: Locator;
  readonly searchJobsButton: Locator;
  readonly jobAlertForm: JobAlertFormComponent;

  constructor(page: Page) {
    super(page);
    // The page has two identical search forms: this one in the page banner, and a hidden one in the header
    // ("Search jobs" in the top bar). Right after loading, only the header field has its "Keyword Search" label,
    // so an unscoped locator can attach to the hidden header field. Scoping to the banner section prevents that.
    const bannerSearch = page.locator('section.page-banner');
    this.keywordInput = bannerSearch.getByRole('textbox', { name: 'Keyword Search' });
    this.searchJobsButton = bannerSearch.getByRole('button', { name: 'Search jobs' });
    this.jobAlertForm = new JobAlertFormComponent(page);
  }

  // The jobs-site cookie banner is added by a script that runs only after the page's "load" event,
  // which can take over 20 s on this site (ads and analytics). Wait for "load" first, so the click's
  // 15 s actionTimeout starts when the banner can actually appear (waitForLoadState uses navigationTimeout, 30 s).
  async acceptCookies(): Promise<void> {
    await this.page.waitForLoadState('load');
    await super.acceptCookies();
  }
  async searchFor(keyword: string): Promise<void> {
    await this.keywordInput.fill(keyword);
    await this.searchJobsButton.click();
    await this.waitForPage(JOBS_URL_PATTERNS.searchResults);
  }
}
