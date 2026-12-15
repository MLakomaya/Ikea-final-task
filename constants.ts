export const JOB_SEARCH = {
  primaryKeyword: "Manager",
  fallbackKeyword: "Designer",
};

export const URL_PATTERNS = {
  jobsSite: /jobs\.ikea\.com/,
  searchResults: /search-jobs/,
  jobDetails: /\/job\//,
  productSearchResults: /\/search\/\?q=/,
  productPage: /\/p\//,
};

export const JOB_ALERT = {
  category: "Business Development",
  location: {
    searchText: "Warsaw",
    suggestion: "Warsaw, Mazovia",
  },
  successMessage: "Your subscription was submitted successfully.",
};

// example.com is reserved for testing: generated emails never reach a real inbox
export const TEST_EMAIL_DOMAIN = "example.com";

export const PRODUCT_SEARCH = {
  storePath: "/gb/en/",
  productName: "BILLY",
  topResultsToCheck: 3,
  unknownTerm: "qwxzzyqq",
  noResultsMessage: "There are no results for",
};
