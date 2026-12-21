// Where things are: paths and URL patterns of the 3 tested applications.
// Page objects may import these; test data lives in test-data/ and is used only by tests.

// www.ikea.com: the global corporate site (baseURL in playwright.config.ts)
export const CORPORATE_ROUTES = {
  home: '/',
};

// jobs.ikea.com: the jobs site
export const JOBS_URL_PATTERNS = {
  site: /jobs\.ikea\.com/,
  searchResults: /search-jobs/,
  jobDetails: /\/job\//,
};

// www.ikea.com/gb/en/: the UK store (the global site has no product search, the Polish store has no English version)
export const STORE_ROUTES = {
  home: '/gb/en/',
};

export const STORE_URL_PATTERNS = {
  searchResults: /\/search\/\?q=/,
  productPage: /\/p\//,
};
