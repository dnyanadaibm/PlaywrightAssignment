# PlaywrightAssignment

Playwright + Cucumber.js BDD automation framework for the [EventHub](https://eventhub.rahulshettyacademy.com/) booking flow.

## Prerequisites

- Node.js 20+
- Chromium (installed via Playwright)

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Install Chromium browser
npx playwright install chromium

# 3. Configure credentials
cp .env.example .env
# Then edit .env and fill in your EventHub credentials:
#   EVENTHUB_USERNAME=your-email@example.com
#   EVENTHUB_PASSWORD=your-password
```

## Running BDD Tests

```bash
npm run test:bdd
```

Tests run headless by default. To run in headed (visible browser) mode:

```bash
HEADED=true npm run test:bdd
```

## Allure Reporting

After running `npm run test:bdd`, an `allure-results/` directory is populated with raw result data.

### Generate the HTML report

```bash
npm run allure:generate
```

This produces an `allure-report/` directory.

### Open the HTML report

```bash
npm run allure:open
```

### Generate and open in one command

```bash
npm run allure:report
```

The report includes:
- Scenario-level pass/fail status
- Step-level breakdown
- Failure screenshots attached inline
- Environment section (Browser, OS, Node version, Base URL)

## Running Tests with npm test

As a convenient shortcut, you can also execute the test suite using standard npm command:

```bash
npm test
```

## GitHub Actions CI/CD

Credentials are **never stored in code**. They are kept as encrypted GitHub Repository Secrets and automatically injected into the runner environment by the workflow. Tests read them via `process.env` — no `.env` file is needed in CI.

### Adding the secrets to your repository

1. Open your repository on GitHub.
2. Click **Settings** (top navigation bar of the repo).
3. In the left sidebar, expand **Secrets and Variables** → click **Actions**.
4. Click **New repository secret** and create each of the following:

   | Secret name         | Value                              |
   |---------------------|------------------------------------|
   | `EVENTHUB_USERNAME` | Your EventHub login e-mail address |
   | `EVENTHUB_PASSWORD` | Your EventHub account password     |

5. Click **Add secret** after each entry.

> **Tip:** Secrets are masked in all workflow logs — GitHub replaces their value with `***` automatically.

### How it works end-to-end

```
GitHub Secret (encrypted at rest)
        │
        ▼  injected by workflow env: block
Runner environment variable  (EVENTHUB_USERNAME / EVENTHUB_PASSWORD)
        │
        ▼  read by
test-data/testData.ts  →  process.env.EVENTHUB_USERNAME / EVENTHUB_PASSWORD
        │
        ▼  passed to
pages/LoginPage.ts  →  page.locator('#email').fill(email)
```

### Workflows

| File | Trigger | Purpose |
|------|---------|---------|
| `.github/workflows/playwright-bdd.yml` | Push / PR to `main` | Runs BDD (Cucumber) tests, uploads Allure results |

The workflow injects `EVENTHUB_USERNAME` and `EVENTHUB_PASSWORD` from secrets into the runner via an `env:` block on the job, so the test process inherits them automatically.

## Project Structure

```
├── features/              # Gherkin feature files
├── pages/                 # Page Object Model classes
├── step-definitions/      # Cucumber step implementations
├── test-data/             # Centralised test data & env-based credentials
├── hooks/                 # Before/After lifecycle hooks
├── support/               # Cucumber World + Allure environment writer
├── .env.example           # Credential template (copy to .env locally)
├── cucumber.js            # Cucumber runner configuration
├── tsconfig.json          # TypeScript configuration
└── .github/workflows/     # CI/CD pipeline
```
