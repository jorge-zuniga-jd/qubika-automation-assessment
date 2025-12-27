# Qubika Automation Assessment — Playwright + TypeScript (POM)

This repository implements a Playwright + TypeScript test suite using the Page Object Model (POM) pattern. The tests are configured to run in Chromium and Firefox browsers against an external QA instance of the Club Administration application.

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

## Project Structure

```
├── src/
│   ├── api/
│   │   └── auth.api.ts          # API utilities for authentication
│   ├── pages/
│   │   ├── BasePage.ts          # Base page class with common methods
│   │   ├── Category.page.ts     # Category page object
│   │   ├── Dashboard.page.ts    # Dashboard page object
│   │   └── LoginPage.ts         # Login page object
│   └── utils/
│       └── userGenerator.ts     # Utility for generating test user data
├── tests/
│   └── e2e.spec.ts               # End-to-end test specifications
├── playwright.config.ts          # Playwright configuration
├── package.json                  # Project dependencies and scripts
└── tsconfig.json                 # TypeScript configuration
```

## Quick Setup

1. **Clone the repository and install dependencies**

   ```bash
   npm install
   npm run install:playwright
   ```

2. **Set environment variables for test credentials (optional, credentials are created via API call)**

   ```bash
   export TEST_USER=your_test_username
   export TEST_PASS=your_test_password
   ```

3. **Build the project (optional, for TypeScript compilation)**

   ```bash
   npm run build
   ```

## Running Tests

### Basic Test Execution

Run all tests in headless mode:
```bash
npm test
```

### Browser-Specific Tests

Run tests in a specific browser:
```bash
npm run test:chromium    # Run in Chromium
npm run test:firefox     # Run in Firefox
```

### Headed Mode (Visible Browser)

Run tests with visible browser windows for debugging:
```bash
npm run test:headed                    # All browsers in headed mode
npm run test:chromium:headed          # Chromium in headed mode
npm run test:firefox:headed           # Firefox in headed mode
```

## Test Reporting

The project generates HTML test execution reports with screenshots on failures.

- **View the latest report**: `npm run report`
- Reports are saved in the `playwright-report/` directory
- Includes test results, screenshots, and traces for failed tests

## Configuration

- **Base URL**: `https://club-administration.qa.qubika.com`
- **Test Timeout**: 30 seconds per test
- **Browsers**: Chromium and Firefox
- **Screenshots**: Captured on test failures
- **Reporter**: HTML report generation

## Notes

- Tests run against an external QA environment, so valid credentials are required via `TEST_USER` and `TEST_PASS` environment variables.
- The test suite uses Page Object Model for maintainable and reusable test code.
- API utilities are available for user registration and authentication.
- Screenshots are automatically captured on test failures and included in the HTML report.

