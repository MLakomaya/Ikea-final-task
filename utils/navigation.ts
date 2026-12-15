import { Page } from '@playwright/test';

// Waits only for the page's HTML, not for every ad/analytics script ("load"), which can hang on IKEA sites.
// Shared by page objects (BasePage) and components, which do not extend BasePage.
export async function waitForPage(page: Page, urlPattern: RegExp): Promise<void> {
  await page.waitForURL(urlPattern, { waitUntil: 'domcontentloaded' });
}
