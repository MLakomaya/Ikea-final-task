# Scenario 3: Code review of the AI-generated test

**Test case:** product search on the IKEA UK store (`/gb/en/`), in [tests/productSearch.spec.ts](tests/productSearch.spec.ts):

1. A user can find products by name.
2. A user can open a product from the search results.
3. A user sees a "no results" message for an unknown search term.

**Process:**

1. The AI generated the test and its page objects. That original version is commit `9d43b1e`.
2. I reviewed the code myself against the 10 review points.
3. The AI reviewed the same code independently.
4. I compared both reviews and fixed the findings in the next commit.

Comments in the code are marked `REVIEW #<point>`. `(me)` marks my findings and `(AI)` marks the AI's.

The UK store was chosen because the global `www.ikea.com` page has no product search, and the Polish store has no English version.

## Comparison of the two reviews

| # | Review point | My review | AI review | Result |
|---|---|---|---|---|
| 1 | Correct usage of POM | OK | **Minor issue:** the search field was in `StoreHomePage`, but it belongs to the header shown on every store page | Fixed: moved to `StoreHeaderComponent`, which pages compose |
| 2 | Separation of test logic and page object logic | OK | OK: page objects act and expose locators, and all assertions are in the tests | No change needed |
| 3 | Readability and clarity | **Issue:** the `combobox` + `/Search/` and `heading level 1` locators cannot be understood without opening the site | Same finding | Fixed: added comments that explain each choice and show the element's text |
| 4 | Naming conventions | OK | **Nit:** test names used two styles ("search by ... shows" and "user can ...") | Fixed: all names follow the "user can ..." / "user sees ..." style |
| 5 | Quality and stability of locators | OK | OK: `data-testid` is the most stable kind of locator. **Note:** `getByRole('link').first()` picks one of the card's 2 links without saying which | Comment added |
| 6 | Proper usage of assertions | OK | **Minor issue:** `toBeVisible()` before `toContainText()` on the same element was redundant, and relevance was checked on the first card only | Fixed: removed the redundant assertion, and now check the top 3 results (a constant) |
| 7 | Avoiding duplication (DRY) | **Issue:** `getByRole('heading', { level: 1 })` is repeated in 3 page classes | Same finding. Also, tests 1 and 2 repeat the same search step | Fixed: `mainHeading` is defined once in `BasePage`. The repeated search step is kept on purpose, because each test must run on its own |
| 8 | Avoiding hardcoded values | OK | OK: all test data is in `constants.ts`. **Note:** the store path and the no-results text tie the test to the English UK store | No change needed (a deliberate choice) |
| 9 | Test stability and flakiness risks | OK | **Real risk:** no cookie banner handling. The UK store shows a banner ("Accept all / Reject all"), and whether it appears depends on region and consent state, so it can cover elements | Fixed: `acceptCookiesWhenShown()` uses `page.addLocatorHandler()` to accept the banner whenever it appears, and does nothing if it never does |
| 10 | Maintainability and scalability | OK | OK: a new store or search term only needs a change in constants. Point 1 improves this further | Improved by the fix for point 1 |

## Summary

- **Both reviews agreed** on readability (point 3) and duplication (point 7). Those were the two issues I found myself.
- **The AI review found 4 more:** the POM placement of the search field, mixed test naming, weak or redundant assertions, and the missing cookie banner handling.
- **The most important one was the cookie banner (point 9).** I missed it because from my location the banner did not block the tests, so they passed. The AI checked the live page and found that the banner is present in all 3 browsers. Without handling, the tests could fail on another machine, in CI or in another region. This shows why it is worth checking the real page and not only the code.
- **One AI suggestion was deliberately not applied:** removing the repeated search step in tests 1 and 2. Test independence matters more than avoiding that duplication.

## Result

All 15 tests pass in Chromium, Firefox and WebKit. That is 3 product search tests and 2 Jobs tests, each run in 3 browsers.
