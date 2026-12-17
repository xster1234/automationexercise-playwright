import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Run tests in parallel. Each test must be independent of the others.
  fullyParallel: true,

  // Fail the CI build if someone accidentally leaves test.only in the code.
  forbidOnly: !!process.env.CI,

  // Retry failed tests on CI only. Locally we want to see failures right away.
  retries: process.env.CI ? 2 : 0,

  // List output in the terminal, plus an HTML report (open with: npm run report).
  reporter: [['list'], ['html', { open: 'never' }]],

  // Settings shared by all tests.
  use: {
    baseURL: 'https://automationexercise.com',
    // Save a trace and a screenshot only when a test fails.
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  // Two projects, so UI and API tests can be run separately.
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
  ],
});
