# IKEA Playwright tests

Final task for the AI QA Engineer Bootcamp: end-to-end tests for [ikea.com](https://www.ikea.com/), written with Playwright + TypeScript using the Page Object Model.

## Requirements

- Node.js 20 or newer (Playwright 1.66 does not run on Node 18)
- Internet access: the tests run against the live IKEA website

## Installation

```bash
git clone https://github.com/MLakomaya/Ikea-final-task.git
cd Ikea-final-task
npm ci
npx playwright install
```

`npm ci` installs the exact package versions from `package-lock.json`. `npx playwright install` downloads the browsers (Chromium, Firefox, WebKit).

## Running the tests

| Command                | What it does                                                      |
| ---------------------- | ----------------------------------------------------------------- |
| `npm test`             | Runs all tests in all 3 browsers, without opening browser windows |
| `npm run test:headed`  | Same, with visible browser windows                                |
| `npm run report`       | Opens the HTML report of the last run                             |
| `npm run lint`         | Checks the code with ESLint, including the Playwright rules       |
| `npm run format`       | Formats all files with Prettier                                   |
| `npm run format:check` | Reports files that are not formatted, without changing them       |

Examples of extra options (passed after `--`):

```bash
npm test -- --project=chromium   # one browser only
npm test -- tests/store          # one application's tests
```

When a test fails, its trace is saved. Open it from the HTML report to see every step with screenshots.

## Test scenarios

The project tests 3 applications: the corporate site `www.ikea.com`, the jobs site `jobs.ikea.com` and the UK store `www.ikea.com/gb/en/`.

| File                                | Scenario                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------- |
| `tests/jobs/jobSearch.spec.ts`      | 1. Search for a job and save it                                                 |
| `tests/jobs/jobAlerts.spec.ts`      | 2. Subscribe to job alerts                                                      |
| `tests/store/productSearch.spec.ts` | 3. Product search (AI-generated test + code review, see [REVIEW.md](REVIEW.md)) |

## Project structure

Each folder level shows which application a file belongs to and what it is responsible for. A new application or section is added as a new folder, without changing existing ones.

```
config/routes.ts         Paths and URL patterns (page objects may use these)
test-data/               Test data, used only by tests: jobs.ts, products.ts
fixtures/index.ts        Single import point for test and expect; provides the page objects
pages/BasePage.ts        Shared behaviour of all pages (cookies, main heading, navigation wait)
pages/corporate/         www.ikea.com: HomePage, CareersPage
pages/jobs/              jobs.ikea.com: JobsHomePage, JobSearchResultsPage, JobDetailsPage
pages/jobs/components/   JobsHeaderComponent, JobAlertFormComponent
pages/store/             UK store: StoreHomePage, ProductSearchResultsPage, ProductPage
pages/store/components/  StoreHeaderComponent
tests/jobs/              Jobs scenarios + openJobsSite.ts (shared navigation to the jobs site)
tests/store/             Store scenarios
utils/navigation.ts      Shared navigation helper
```
