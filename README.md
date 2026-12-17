# automationexercise-playwright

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
| `npm run report` | Open the HTML report from the last run |
| `npm run typecheck` | Check the TypeScript code for type errors |

## Project structure

```
tests/ui/      UI tests (use Page Objects)
tests/api/     API tests (no browser)
pages/         Page Object Model classes
test-data/     Test data and helpers
```

See [PLAN.md](PLAN.md) for the plan and the reasoning behind the choices.
