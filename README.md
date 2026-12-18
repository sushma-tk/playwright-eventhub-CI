# Playwright EventHub CI

![Playwright Tests](https://github.com/sushma-tk/playwright-eventhub-CI/actions/workflows/playwright.yml/badge.svg)

Playwright (JavaScript) UI and API tests for the EventHub practice app, running automatically with GitHub Actions.

## What's tested

- **Login test:** logs in through the login page
- **API + UI test:** finds an event and creates a booking through the API, checks it in the UI, then cancels it through the API

## Project structure

```
pages/      Page Object Model classes (one per page)
tests/      Test files only
utils/      API helper and test data
.github/workflows/playwright.yml   CI workflow
```

## How CI is set up

- Tests run automatically on every **push** and **pull request** to `main`
- They can also be started manually from the **Actions** tab
- Tests run on a GitHub-hosted Ubuntu runner, in Chrome
- Login details are stored in **GitHub Secrets**, not in the code
- Locally, login details come from a `.env` file, which is git-ignored
- The HTML report is uploaded after every run, even when tests fail

## Workflow file

`.github/workflows/playwright.yml` has:

- `on` → when it runs (push, pull request, manual)
- `permissions` → read-only access to the code
- `jobs` → one job called `test`, on `ubuntu-latest`
- `steps` → get the code, install Node, install packages, install Chrome, run the tests, upload the report
- `env` → passes the GitHub Secrets to the tests

## Settings in `playwright.config.js`

On every run:

- Headless browser
- Screenshot only on failure
- Trace kept on failure

Only on GitHub (`process.env.CI`):

- 1 worker
- 1 retry
- Fails if `test.only` is left in

The config also has 5 projects (Chrome, Firefox, Safari, Samsung and iPhone emulation). CI runs Chrome; all 5 can be run locally.

## GitHub setup

1. Created a new repository
2. Added secrets in **Settings → Secrets and variables → Actions**:
   - `EVENTHUB_EMAIL`
   - `EVENTHUB_PASSWORD`
3. Gave the personal access token the `workflow` scope so the YAML file could be pushed
4. Pushed the code, which started the first run

## See results

- **Quick check:** ✅ or ❌ next to each commit and pull request
- **Log:** Actions tab → latest run → `test` job → **Run tests** step
- **HTML report:** download **playwright-report** from **Artifacts** at the bottom of the run, unzip it, then run:

```bash
npx playwright show-report path/to/playwright-report
```

## Run locally

Create a `.env` file in the main folder:

```
EVENTHUB_EMAIL=your-email
EVENTHUB_PASSWORD=your-password
```

Then run:

```bash
npm ci
npx playwright install
npx playwright test
```