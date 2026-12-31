---
name: playwright
description: "Write and debug Playwright browser tests with scoped locators, isolated accounts, network fixtures, web-first assertions and trace evidence."
category: testing
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["playwright", "e2e", "trace-viewer", "locators", "fixtures", "test-isolation", "ci", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Playwright browser tests

Choose one outcome a user could observe. For “remove a cart item,” verify that the chosen row disappears and the other row survives. A successful click alone says nothing about which item the app removed.

The examples target `@playwright/test` 1.66.1. Use the repository's package manager and browser projects. For a fresh npm project with the dependency installed, run `npx playwright install chromium`, then run the [standalone cart test](gpt.md). [Playwright test guidance](https://playwright.dev/docs/best-practices)

## Build the shortest reliable test

1. Arrange the state the scenario depends on. Use a fixture or test API to create records when creation itself is outside the scenario. Give every test ownership of its records and clean up by ID.
2. Navigate to the relevant page. Scope a repeated button to a named dialog, list item or table row. Prefer a role and accessible name or an associated label. Use a test ID when it is the agreed stable contract.
3. Let Playwright wait for actionability. Assert the resulting state with an awaited locator assertion such as `await expect(status).toHaveText('Saved')`. A one-time read of `textContent()` can capture an intermediate render.
4. For persistence, reload and assert again against the real test backend. If the test mocks the response, report what the browser sent and rendered. Keep a separate integration test for persistence.

## Isolate people and data

A fresh browser context separates cookies and local storage. It can still share a cart, inbox or tenant with another test. For read-only scenarios, reuse approved storage state. For scenarios that mutate account settings, allocate an account per parallel worker and reset it between tests. Include a run and shard identifier when leasing accounts across machines.

Use separate contexts for two users in one scenario and close them in a finally block. Save authentication state outside source control and keep it out of uploaded artifacts. If sessions vanish between runs, check whether the application uses session storage, IndexedDB, cookies or server-side expiry. [Authentication](https://playwright.dev/docs/auth)

## Investigate failures

Reproduce a single test on its original browser with `npx playwright test cart.spec.ts --workers=1 --retries=0 --trace on`. Use the [trace guide](gemini.md) to find the first mismatch. After the fix, repeat the test and run its neighbors with normal concurrency. For pipeline-only failures, compare shard data, time zone, viewport, locale, browser version and the running application build.
