# weCars

Browser test automation for the weCars project using Playwright.

## Setup

1. Install dependencies:

   ```cmd
   npm install
   ```

2. Install the Playwright browser:

   ```cmd
   npx playwright install chromium
   ```

3. Copy `.env.example` to `.env` and update values when needed:

   ```cmd
   copy .env.example .env
   ```

## Run tests

Run the complete test suite:

```cmd
npm test
```

Run tests in headed mode:

```cmd
npm run test:headed
```

Run a specific test file:

```cmd
npx playwright test tests\buyer\searchForCar.spec.ts
```

Open the HTML test report:

```cmd
npm run test:report
```

## Basic CMD commands

Navigate to the project:

```cmd
cd C:\Users\fabia\tests\weCars\weCars
```

List project files:

```cmd
dir
```

Check Git changes:

```cmd
git status
```

## Test organization

- `tests/buyer` covers car search, listing details, and contacting sellers.
- `tests/seller` covers creating and managing car listings.
- `tests/user` covers account access and shared marketplace experience.
- `tests/auth.setup.ts` checks that the configured site is reachable.

Test cases are templates registered as skipped Playwright tests. Replace the
TODO routes, locators, and test data with the app's actual values, then remove
`test.skip` to enable a case. Run a specific area with:

```cmd
npx playwright test tests\buyer
npx playwright test tests\seller
npx playwright test tests\user
```
