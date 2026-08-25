# Playwright BDD EventHub Automation Framework — Plan

## Top-Level Overview

**Goal:** Transform the existing bare-bones Playwright + TypeScript project into a full BDD automation framework using Cucumber.js, covering the complete EventHub booking flow (login → create event → book event). Allure reporting and GitHub Actions CI/CD pipeline are both required deliverables.

**Scope:**
- Install and configure Cucumber.js BDD, Allure reporter, and TypeScript support
- Build Page Object Model (POM) for all pages in the booking flow
- Write BDD feature files and step definitions covering the full booking flow
- Centralize test data and environment-based credential management (credentials from GitHub Secrets / env vars only — never hardcoded)
- Add lifecycle hooks (browser setup/teardown, failure screenshots)
- Generate Allure reports with screenshots and environment metadata
- Update the GitHub Actions workflow to run BDD tests, generate Allure results, and publish artifacts

**Application Under Test:** https://eventhub.rahulshettyacademy.com/

**Credentials:** Managed via environment variables `EVENTHUB_USERNAME` / `EVENTHUB_PASSWORD` only. Never hardcoded.

**Non-Goals:**
- No unit tests for the framework itself
- No multi-environment/multi-browser matrix (chromium is the primary browser; framework stays extensible)
- The nested `PlaywrightAssignment/` subfolder is out of scope

---

## Folder Structure Target

```
PlaywrightAssignment/
├── features/
│   └── FullBookingFlow.feature
├── pages/
│   ├── LoginPage.ts
│   ├── HomePage.ts
│   ├── EventCreationPage.ts
│   ├── EventDetailsPage.ts
│   └── BookingPage.ts
├── step-definitions/
│   ├── loginSteps.ts
│   ├── eventCreationSteps.ts
│   └── bookingSteps.ts
├── test-data/
│   └── testData.ts
├── hooks/
│   └── hooks.ts
├── support/
│   └── world.ts           (Cucumber World — shared browser/page context)
├── allure-results/        (generated at runtime)
├── allure-report/         (generated at runtime)
├── .env.example           (template; actual .env is gitignored)
├── .gitignore             (updated)
├── cucumber.js            (Cucumber runner config)
├── tsconfig.json          (new)
├── playwright.config.ts   (retained for standalone Playwright runs)
├── package.json           (updated)
└── .github/workflows/
    └── playwright-bdd.yml (updated CI/CD)
```

---

## Sub-Tasks

---

### Sub-Task 1 — Framework Setup

**Status:** [ ] pending

**Intent:**  
Install all required dependencies and wire together the foundational config files so the project compiles and runs a no-op Cucumber scenario without errors.

**Expected Outcomes:**
- `npx ts-node --version` and TypeScript compilation succeed
- `npm run test:bdd` exits with "0 scenarios" (no failures)
- `npm run test` (plain Playwright) still works
- Folder scaffold exists (empty directories/placeholder files)

**Todo List:**
1. Add dev dependencies to `package.json`:
   - `@cucumber/cucumber` (latest stable)
   - `ts-node` (latest stable)
   - `dotenv` (latest stable)
   - `allure-playwright` (latest stable — for Allure + Playwright)
   - `@cucumber/html-formatter` (latest stable)
   - `allure-commandline` (latest stable)
   - `@shelex/cucumber-js-allure-reporter` — **verify if this package is currently maintained; if not, use `allure-cucumberjs` from the official Allure team as the actively maintained alternative**
2. Create `tsconfig.json` targeting ES2020, module CommonJS, strict mode, path aliases as needed
3. Create `cucumber.js` (CommonJS config) pointing:
   - features: `features/**/*.feature`
   - require: `step-definitions/**/*.ts`, `hooks/**/*.ts`, `support/**/*.ts`
   - require-module: `ts-node/register`
   - format: Allure reporter + progress
4. Add npm scripts:
   - `"test:bdd"`: `cucumber-js`
   - `"allure:generate"`: `allure generate allure-results --clean -o allure-report`
   - `"allure:open"`: `allure open allure-report`
   - `"allure:report"`: `npm run allure:generate && npm run allure:open`
5. Create `support/world.ts` — Cucumber World class holding `browser`, `context`, `page` references
6. Create `.env.example` with placeholder keys `EVENTHUB_USERNAME=` and `EVENTHUB_PASSWORD=`
7. Update `.gitignore` to include `allure-results/`, `allure-report/`, `.env`, `test-results/`, `screenshots/`
8. Create empty placeholder directories: `features/`, `pages/`, `step-definitions/`, `test-data/`, `hooks/`

**Relevant Context:**
- Existing `package.json`: `c:\USAA\PlaywrightAssignment\package.json`
- Existing `playwright.config.ts`: `c:\USAA\PlaywrightAssignment\playwright.config.ts`
- Existing `.gitignore`: `c:\USAA\PlaywrightAssignment\.gitignore`
- No `tsconfig.json` exists yet — must be created from scratch

**Allure Reporter Note:**  
`@shelex/cucumber-js-allure-reporter` has known maintenance gaps. The plan uses `allure-cucumberjs` (official Allure npm package) as the primary Allure Cucumber reporter, which is actively maintained. Confirm this during implementation.

---

### Sub-Task 2 — BDD Scenario Design (Feature File)

**Status:** [ ] pending

**Intent:**  
Write the Gherkin feature file that describes the full booking flow end-to-end. Scenarios must be self-contained, readable, and map to real pages without encoding page-level implementation details.

**Expected Outcomes:**
- `features/FullBookingFlow.feature` exists and parses without errors
- Cucumber reports "undefined" steps (not parse errors) when no step defs exist yet
- All steps are phrased in plain English that a business stakeholder can understand

**Todo List:**
1. Create `features/FullBookingFlow.feature` with:
   - **Feature:** `EventHub Full Booking Flow`
   - **Background:** User is on the EventHub login page
   - **Scenario:** `Create a new event and complete booking`
     - Given: User launches EventHub application
     - When: User logs in with valid credentials
     - Then: User should be on the home page
     - When: User creates a new event with unique details
     - Then: The event should be created successfully
     - When: User searches for the created event
     - And: User opens the event details
     - When: User books the event
     - Then: The booking should be confirmed successfully
2. Ensure the event name step uses a dynamic placeholder (passed via data table or scenario context — the actual dynamic name is generated in test data, not the feature file)

**Relevant Context:**
- Application URL: `https://eventhub.rahulshettyacademy.com/`
- Login flow leads to a home/dashboard page
- Event creation requires: name, category, date, banner image upload
- Booking flow: search event → open → Book Now → select tickets → confirm

---

### Sub-Task 3 — Page Object Development

**Status:** [ ] pending

**Intent:**  
Implement all Page Object classes with locators and action methods. No assertions or test logic belong here — only UI interactions and element accessors.

**Expected Outcomes:**
- All 5 page objects compile without TypeScript errors
- Methods are atomic (one action per method)
- Locators use stable selectors (role, label, test-id preferred over CSS class chains)
- Each class accepts a Playwright `Page` in its constructor

**Todo List:**

1. **`pages/LoginPage.ts`**
   - Constructor: `(page: Page)`
   - `navigateTo(url: string)`: go to URL
   - `enterEmail(email: string)`
   - `enterPassword(password: string)`
   - `clickLogin()`
   - `getWelcomeMessage()`: returns locator/text for post-login confirmation

2. **`pages/HomePage.ts`**
   - Constructor: `(page: Page)`
   - `clickCreateEvent()`
   - `searchEvent(name: string)`
   - `openEventByName(name: string)`
   - `isOnHomePage()`: returns boolean/locator for home page indicator

3. **`pages/EventCreationPage.ts`**
   - Constructor: `(page: Page)`
   - `fillEventName(name: string)`
   - `selectCategory(category: string)`
   - `selectDate(date: string)`
   - `uploadBanner(filePath: string)`
   - `saveEvent()`
   - `getSuccessMessage()`: returns locator for success confirmation

4. **`pages/EventDetailsPage.ts`**
   - Constructor: `(page: Page)`
   - `validateEventTitle(name: string)`: asserts title visible
   - `clickBookNow()`

5. **`pages/BookingPage.ts`**
   - Constructor: `(page: Page)`
   - `selectTicketQuantity(quantity: number)`
   - `confirmBooking()`
   - `getBookingConfirmation()`: returns locator for booking confirmation message

**Relevant Context:**
- All pages use the shared `Page` object injected from the Cucumber World
- Locators must be discovered by running the app — the implementation agent must inspect the live application or use Playwright's inspector

---

### Sub-Task 4 — Step Definition Implementation

**Status:** [ ] pending

**Intent:**  
Map every Gherkin step in the feature file to a concrete implementation using the page object methods. Step definitions must not contain locators, hardcoded waits, or assertions beyond what is needed to verify the step outcome.

**Expected Outcomes:**
- Every step in `FullBookingFlow.feature` has a matching step definition
- No `undefined` steps when `npm run test:bdd` runs
- Steps use `this.page` (from World) and page object instances
- Assertions use `expect` from `@playwright/test`

**Todo List:**

1. **`step-definitions/loginSteps.ts`**
   - `Given('User launches EventHub application', ...)` → `LoginPage.navigateTo(BASE_URL)`
   - `When('User logs in with valid credentials', ...)` → use `TestData.email` / `TestData.password`
   - `Then('User should be on the home page', ...)` → `HomePage.isOnHomePage()`

2. **`step-definitions/eventCreationSteps.ts`**
   - `When('User creates a new event with unique details', ...)` → `HomePage.clickCreateEvent()` + `EventCreationPage` fill methods using `TestData.eventName`
   - `Then('The event should be created successfully', ...)` → `EventCreationPage.getSuccessMessage()`

3. **`step-definitions/bookingSteps.ts`**
   - `When('User searches for the created event', ...)` → `HomePage.searchEvent(TestData.eventName)`
   - `And('User opens the event details', ...)` → `HomePage.openEventByName(TestData.eventName)`
   - `When('User books the event', ...)` → `EventDetailsPage.clickBookNow()` + `BookingPage.selectTicketQuantity(1)` + `BookingPage.confirmBooking()`
   - `Then('The booking should be confirmed successfully', ...)` → `BookingPage.getBookingConfirmation()`

**Relevant Context:**
- World instance provides `this.page`, `this.browser`, `this.context`
- `TestData.eventName` is generated once per run in test-data and shared via World or module scope
- No `page.waitForTimeout()` — use `waitForSelector`, `waitForURL`, or locator auto-waiting

---

### Sub-Task 5 — Test Data Management

**Status:** [ ] pending

**Intent:**  
Centralize all test data in one file. Credentials come from environment variables. The event name is dynamically generated to prevent duplicate conflicts across runs.

**Expected Outcomes:**
- `test-data/testData.ts` exports a `TestData` object
- Email/password read from `process.env.EVENTHUB_USERNAME` / `EVENTHUB_PASSWORD`
- `eventName` is unique per run (timestamp-based)
- A banner image asset exists for event creation upload

**Todo List:**
1. Create `test-data/testData.ts`:
   ```
   export const TestData = {
     baseUrl: 'https://eventhub.rahulshettyacademy.com/',
     email: process.env.EVENTHUB_USERNAME || '',
     password: process.env.EVENTHUB_PASSWORD || '',
     eventName: `Automation_Event_${Date.now()}`,
     eventCategory: '<to be determined by inspecting the app>',
     eventDate: '<a future date string in the format the app expects>',
     bannerImagePath: 'test-data/assets/banner.png',
     ticketQuantity: 1
   };
   ```
2. Create `test-data/assets/` directory with a small placeholder `banner.png` (1×1 pixel PNG is sufficient — just needs to be a valid image file for upload)
3. Load `dotenv` config at the top of `testData.ts` so `.env` values are available locally
4. Export `eventName` as a `let` or via a getter so it can be shared across step definition files in the same run

**Relevant Context:**
- `.env.example` created in Sub-Task 1
- Credentials must never appear in committed code — validate this at review time

---

### Sub-Task 6 — Hooks & Test Lifecycle

**Status:** [ ] pending

**Intent:**  
Implement Cucumber Before/After hooks that manage browser lifecycle and capture failure screenshots automatically.

**Expected Outcomes:**
- A browser, context, and page are created before each scenario
- All are closed after each scenario regardless of pass/fail
- A screenshot is attached to the Allure report on failure
- The World object is populated with `browser`, `context`, `page`

**Todo List:**
1. Create `hooks/hooks.ts`:
   - `Before` hook:
     - Launch `chromium` browser (headed=false by default, `HEADED=true` env var for local debug)
     - Create new browser context
     - Create new page
     - Assign to `this.browser`, `this.context`, `this.page` (World)
   - `After` hook:
     - If scenario failed: take screenshot via `this.page.screenshot()` and attach to Allure world
     - Close `this.context` and `this.browser`
2. Ensure `support/world.ts` defines typed properties for `browser`, `context`, `page` so TypeScript does not complain in hooks and step definitions
3. Screenshots saved to `screenshots/` directory and also attached inline to Allure report

**Relevant Context:**
- Cucumber World (`support/world.ts`) must be set via `setWorldConstructor`
- Allure attachment API: `this.attach(screenshot, 'image/png')`

---

### Sub-Task 7 — Allure Reporting Integration

**Status:** [ ] pending

**Intent:**  
Ensure Allure is correctly wired into the Cucumber runner so that after `npm run test:bdd`, a full Allure result set is produced. Running `npm run allure:report` should open a visual HTML report with pass/fail, steps, screenshots, and environment info.

**Expected Outcomes:**
- `allure-results/` is populated after test run
- `allure-report/` is generated by `npm run allure:generate`
- Report shows: scenario name, step-level pass/fail, failure screenshots, environment section (browser, OS, URL)
- `allure-results/environment.properties` is written during the run

**Todo List:**
1. Confirm Allure Cucumber reporter package choice (official `allure-cucumberjs` preferred — verify it is the actively maintained package)
2. Update `cucumber.js` format section to include the Allure formatter pointing output to `allure-results/`
3. Create `support/allureEnvironment.ts` (or add to hooks):
   - After all tests (use `AfterAll` hook or a custom formatter hook), write `allure-results/environment.properties`:
     ```
     Browser=chromium
     BaseURL=https://eventhub.rahulshettyacademy.com/
     NodeVersion=<process.version>
     OS=<os.platform()>
     ```
4. Verify screenshot attachment in `After` hook integrates with Allure's attachment model
5. Add `allure-results/` and `allure-report/` to `.gitignore` (already planned in Sub-Task 1 — confirm)
6. Document `npm run allure:report` in README

**Relevant Context:**
- `cucumber.js` format config from Sub-Task 1
- Hooks from Sub-Task 6 already capture screenshots — Sub-Task 7 ensures they are attached to Allure correctly

---

### Sub-Task 8 — GitHub Actions CI/CD Pipeline Update

**Status:** [ ] pending

**Intent:**  
Update the existing GitHub Actions workflow to run the Cucumber BDD suite, publish Allure results as an artifact, and use GitHub Secrets for credentials. The existing `playwright.yml` should be replaced or supplemented with `playwright-bdd.yml`.

**Expected Outcomes:**
- Workflow triggers on push/PR to `main`
- Credentials injected via `EVENTHUB_USERNAME` and `EVENTHUB_PASSWORD` GitHub Secrets — never hardcoded
- BDD tests run via `npm run test:bdd`
- Allure results uploaded as artifact `allure-results`
- Workflow file passes YAML lint

**Todo List:**
1. Create `.github/workflows/playwright-bdd.yml`:
   - Trigger: push and PR to `main`
   - Runner: `ubuntu-latest`
   - Env block: `EVENTHUB_USERNAME: ${{ secrets.EVENTHUB_USERNAME }}` and `EVENTHUB_PASSWORD: ${{ secrets.EVENTHUB_PASSWORD }}`
   - Steps:
     1. `actions/checkout@v4`
     2. `actions/setup-node@v4` with `node-version: '20'`
     3. `npm ci`
     4. `npx playwright install chromium --with-deps`
     5. `npm run test:bdd`
     6. `actions/upload-artifact@v4` — upload `allure-results/` with 30-day retention (always runs, even on failure)
2. Keep the existing `playwright.yml` for the standalone Playwright spec runs, or consolidate into one file — decision: **keep separate** so Playwright spec tests and BDD tests can be triggered and reviewed independently
3. Add a comment block at the top of the workflow explaining how to configure the GitHub Secrets (`Settings → Secrets and Variables → Actions`)

**Security Note:**  
`EVENTHUB_USERNAME` and `EVENTHUB_PASSWORD` must be configured as GitHub Repository Secrets. The workflow file must never contain their literal values. This is enforced by using `${{ secrets.* }}` only.

**Relevant Context:**
- Existing workflow: `.github/workflows/playwright.yml`
- GitHub Secrets setup: repository owner must navigate to Settings → Secrets and Variables → Actions and create `EVENTHUB_USERNAME` and `EVENTHUB_PASSWORD` manually

---

### Sub-Task 9 — Quality Review & Final Validation

**Status:** [ ] pending

**Intent:**  
Perform a structured review pass across all deliverables to ensure the framework meets the defined quality standards before handover.

**Expected Outcomes:**
- TypeScript compiles with no errors: `npx tsc --noEmit`
- All BDD scenarios run end-to-end against the live EventHub application
- Allure report is generated and visually correct
- No hardcoded credentials anywhere in the codebase
- No locators in step definitions
- No `page.waitForTimeout()` calls

**Todo List:**
1. Run `npx tsc --noEmit` — fix any TypeScript errors
2. Run `npm run test:bdd` — confirm all scenarios pass
3. Run `npm run allure:generate` — confirm report generation
4. Grep codebase for hardcoded credential strings — confirm none found
5. Grep step-definitions for locator patterns (e.g., `#`, `.`, `>>`, `getByRole` used directly) — confirm none found
6. Grep for `waitForTimeout` — confirm none found
7. Confirm `allure-results/environment.properties` is present after test run
8. Confirm `screenshots/` directory is gitignored
9. Update `README.md` with:
   - Project overview
   - Setup instructions (clone, `npm install`, set env vars)
   - How to run BDD tests locally
   - How to generate and open Allure report
   - How to configure GitHub Secrets for CI

**Relevant Context:**
- All previous sub-tasks must be complete before this review
- README currently exists in the repo root but has minimal content

---

## Execution Order

```
Sub-Task 1: Framework Setup
        ↓
Sub-Task 2: BDD Scenario Design
        ↓
Sub-Task 3: Page Object Development
        ↓
Sub-Task 4: Step Definition Implementation
        ↓
Sub-Task 5: Test Data Management
        ↓
Sub-Task 6: Hooks & Test Lifecycle
        ↓
Sub-Task 7: Allure Reporting Integration
        ↓
Sub-Task 8: GitHub Actions CI/CD
        ↓
Sub-Task 9: Quality Review & Final Validation
```

---

## Key Decisions & Constraints

| Decision | Choice | Rationale |
|----------|--------|-----------|
| BDD runner | `@cucumber/cucumber` | Standard, actively maintained |
| Allure Cucumber reporter | `allure-cucumberjs` (official Allure team) | `@shelex/cucumberjs-allure2-reporter` has maintenance gaps |
| Credentials | GitHub Secrets + env vars only | Security policy — never hardcoded |
| Browser | Chromium (default) | Single browser keeps framework focused; easily extended |
| TypeScript module | CommonJS | Required by `ts-node` + Cucumber interop |
| World class | Custom `setWorldConstructor` | Shares browser/page/context across hooks and step defs |
| Screenshot attachment | Inline Allure attachment via `this.attach()` | Keeps screenshots in report without separate file management |
