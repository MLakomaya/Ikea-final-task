import { Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { StoreHeaderComponent } from './components/StoreHeaderComponent';
import { STORE_ROUTES } from '../../config/routes';

export class StoreHomePage extends BasePage {
  readonly header: StoreHeaderComponent;

  constructor(page: Page) {
    super(page);
    this.header = new StoreHeaderComponent(page);
  }

  async open(): Promise<void> {
    // REVIEW #9 Stability (AI): the generated code had no cookie banner handling. The UK store shows
    // "You are in control of your own cookies" (Accept all / Reject all) a moment after loading, and
    // whether it appears depends on region and consent state, so it can cover elements and fail tests.
    // FIXED: register a handler that accepts the banner whenever it appears, and does nothing if it never does.
    await this.acceptCookiesWhenShown();
    await this.page.goto(STORE_ROUTES.home, { waitUntil: 'domcontentloaded' });
  }
}
