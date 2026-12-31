---
name: playwright-ci
description: "Run Playwright tests in CI, isolate workers, merge shard reports and diagnose failures that disappear on retry."
category: testing
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["playwright", "ci", "sharding", "traces", "flakes", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Playwright in CI

Reproduce the failing job before changing concurrency. Record the commit, lockfile, `npx playwright --version`, browser project, shard, worker count and target URL. Start with one worker and zero retries on the same test data. If that passes, restore parallelism and check for a shared account, conflicting fixture keys or an overloaded service.

## A two-shard GitHub Actions run

This example targets Playwright Test 1.66.1 in a project with an npm lockfile and a Chromium-only configuration. Have the project start a test app through `webServer` or use a dedicated test environment. Install every browser your projects actually use. For a containerized runner, match the Playwright image version to the lockfile. [CI setup](https://playwright.dev/docs/ci)

Merge these options into the existing configuration. A retry trace records the retry. To inspect an initial failure, rerun locally with `--trace on --retries=0`.

```ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  use: {
    trace: process.env.CI ? 'on-first-retry' : 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
});
```

Save the workflow under `.github/workflows/`. The merge job downloads all available shard archives into one directory. Keep the test jobs as required checks so a successful merge cannot hide a failed suite.

```yaml
name: Browser tests
on: [pull_request]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 25
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2]
    steps:
      - uses: actions/checkout@v7
        with:
          persist-credentials: false
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --reporter=blob --shard=${{ matrix.shard }}/2
      - uses: actions/upload-artifact@v7
        if: ${{ !cancelled() }}
        with:
          name: blob-${{ matrix.shard }}
          path: blob-report/*.zip
          if-no-files-found: error
          retention-days: 3
  report:
    needs: test
    if: ${{ !cancelled() }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          persist-credentials: false
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - uses: actions/download-artifact@v8
        with:
          pattern: blob-*
          path: reports
          merge-multiple: true
      - run: npx playwright merge-reports --reporter=html reports
      - uses: actions/upload-artifact@v7
        with:
          name: browser-report
          path: playwright-report/
          retention-days: 3
      - name: Check both shards contributed
        run: test "$(find reports -name '*.zip' | wc -l)" -eq 2
```

## When the report looks wrong

- **One shard does all the work.** By default files are scheduling units. Split oversized files, or enable `fullyParallel` once each test owns its data. Compare elapsed time and test counts per shard. Sharding does not predict individual test durations.
- **Same test fails only in parallel.** Include the CI run, shard and parallel worker index in mutable account leases or seeded record keys. A worker index alone can repeat across machines. Generate storage state inside each job and exclude it from artifacts.
- **Retries pass.** Inspect the original error and retry trace together. Reproduce with `npx playwright test --workers=1 --retries=0 --repeat-each=5` on the affected file. Use `--fail-on-flaky-tests` when the team requires a clean first attempt.
- **Missing results.** Check for a failure before the runner started, a changed output directory or an empty shard. Compare discovered cases with `npx playwright test --list`. Keep traces and reports access-controlled because they may contain request data.

Test the workflow with two independent spec files. Make one assertion fail in a scratch branch. Both archives should arrive, the report should show the failure and the test job should stay red. [Sharding and merging](https://playwright.dev/docs/test-sharding) · [Trace viewer](https://playwright.dev/docs/trace-viewer)
