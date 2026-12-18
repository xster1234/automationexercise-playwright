import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Run tests in parallel. Each test must be independent of the others.
  fullyParallel: true,

  // Fail the CI build if someone accidentally leaves test.only in the code.
  forbidOnly: !!process.env.CI,

  // automationexercise.com is a shared public site that sometimes answers
  // "This website is under heavy load (queue full)". To keep that from failing
  // correct tests, a failed test is tried again. A test that only passes on the
  // retry is marked "flaky" in the report, so the problem is still visible.
  retries: process.env.CI ? 2 : 1,

  // Run at most 2 tests at the same time, so we put less load on the site.
  workers: 2,

  // SLOW_MO is set by "npm run test:show" so you can follow the tests with your eyes.
  // A slowed-down test needs more time, so the time limit per test is raised too.
  timeout: process.env.SLOW_MO ? 120_000 : 30_000,

  // List output in the terminal, plus an HTML report (open with: npm run report).
  reporter: [['list'], ['html', { open: 'never' }]],

  // Settings shared by all tests.
  use: {
    baseURL: 'https://automationexercise.com',
    // The site marks elements for testing with data-qa="...",
    // so getByTestId('login-email') finds data-qa="login-email".
    testIdAttribute: 'data-qa',
    // Save a trace and a screenshot only when a test fails.
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // Pause (in milliseconds) before every browser action. 0 = full speed.
    launchOptions: { slowMo: Number(process.env.SLOW_MO) || 0 },
  },

  // Three projects, so API, UI and E2E tests can be run separately.
  projects: [
    {
      name: 'api',
      testDir: './tests/api',
    },
    {
      name: 'ui',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      // End-to-end tests: whole customer journeys across many pages.
      // They have more steps than the UI tests, so they get twice the time.
      name: 'e2e',
      testDir: './tests/e2e',
      use: { ...devices['Desktop Chrome'] },
      timeout: process.env.SLOW_MO ? 240_000 : 60_000,
    },
  ],
});
