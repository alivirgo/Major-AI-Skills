---
title: "Read the first failed Playwright action"
description: "Interpret Playwright trace timelines, strict locator errors and cross-worker state collisions."
category: "Testing / Playwright"
tags: ["playwright", "trace", "diagnostics", "gemini"]
---

# Read the first failed Playwright action

Open a local trace with `npx playwright show-trace path/to/trace.zip`. Match its test title, browser project and retry number to the failure. A passing retry may show a different page state from the first attempt.

| Signal in the trace | What to inspect |
| --- | --- |
| Strict mode finds two buttons | Compare their accessible names and parent containers. Scope the locator to the intended row or dialog before selecting the button. |
| An element intercepts a click | Inspect the action log and snapshot for a modal, overlay or animation. Wait for the blocking state to clear or handle it as a real user would. |
| Click succeeds but no request appears | Check client errors and the enabled state during hydration. Compare the request listener's registration time with the action. |
| Request succeeds but the old data returns | Check response body, subsequent refresh requests, cached data and whether another worker overwrote the same record. |
| Only the parallel run fails | Compare account IDs and seeded keys across shards. A fresh context can still point at a shared backend row. |

For a report, include the first failing step, expected result, actual result and the evidence that distinguishes the likely causes. Redact cookies, personal data and signed URLs. Reproduce a suspected race with a controlled delayed response in the test environment and verify the same assertion still holds. [Trace Viewer](https://playwright.dev/docs/trace-viewer)
