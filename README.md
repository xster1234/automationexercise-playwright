# automationexercise-playwright

[![Playwright Tests](https://github.com/xster1234/automationexercise-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/xster1234/automationexercise-playwright/actions/workflows/playwright.yml)

Automated UI and API tests for [automationexercise.com](https://automationexercise.com/),
written with [Playwright Test](https://playwright.dev/) and TypeScript.

## Getting started

Requires Node.js (LTS).

```bash
npm install
npx playwright install chromium
```

## Running the tests

| Command | What it does |
|---|---|
| `npm test` | Run all tests |
| `npm run test:api` | Run only the API tests |
| `npm run test:ui` | Run only the UI tests |
| `npm run test:e2e` | Run only the end-to-end tests (whole customer journeys) |
| `npm run test:headed` | Run the UI and E2E tests with a visible browser window |
| `npm run test:show` | Run the UI and E2E tests one at a time in a visible, slowed-down browser, to watch what they do |
| `npm run test:watch` | Open Playwright UI Mode to run tests and step through them visually |
| `npm run report` | Open the HTML report from the last run |
| `npm run typecheck` | Check the TypeScript code for type errors |

## Project structure

```
tests/ui/      UI tests, one feature at a time (use Page Objects)
tests/e2e/     End-to-end tests: whole customer journeys (use Page Objects)
tests/api/     API tests (no browser)
pages/         Page Object Model classes
test-data/     Test data and helpers
```

## Continuous integration

GitHub Actions runs all tests on every push to `main` and on every pull request
(see `.github/workflows/playwright.yml`). The HTML report from each run can be
downloaded from the run's summary page under **Artifacts**.

The site is protected by Cloudflare, which sometimes blocks GitHub's servers,
either with HTTP 403 or with a "Please wait while your request is being verified"
page. The workflow checks this first by asking the API once: if the answer is not
real JSON, the tests are skipped and the run shows a "Tests skipped" warning
instead of failing. Use
**Re-run jobs** on GitHub to try again later.

See [PLAN.md](PLAN.md) for the plan and the reasoning behind the choices.
