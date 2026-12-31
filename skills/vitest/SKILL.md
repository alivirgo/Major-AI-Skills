---
name: vitest
description: "Write Vitest unit and component tests, control asynchronous timers and mocks, measure coverage and reproduce order-dependent failures."
category: testing
risk: safe
source: self
source_type: self
date_added: "2026-09-13"
tags: ["vitest", "testing", "unit-test", "vite", "isolation", "mocks", "coverage", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Vitest

Start with the project's test script, Vitest and Vite versions, Node runtime and selected project. Vitest 5 requires Node 22.12 or newer and Vite 6.4 or newer. Check the installed lockfile before changing a shared project. [Migration guide](https://vitest.dev/guide/migration/) · [Vitest 5.1](https://vitest.dev/blog/vitest-5-1.html)

## Pick the test boundary

Use the Node environment for pure functions and server code. Use a DOM environment for component behavior that needs document APIs. For layout, native focus behavior or browser-only dependencies, use Browser Mode or the project's browser suite. A mock DOM cannot establish where an element renders.

Write the assertion against the public result. If the bug is an extra request, assert the call count and arguments as well. For a promise, await the assertion or return it to the runner. For debounced work, check both sides of the deadline with [a controlled clock](gpt.md).

## Give each test its own state

| Need | Mechanism |
| --- | --- |
| Forget calls but keep a mock implementation | `mockClear()` |
| Clear calls and reset a mock to its initial behavior | `mockReset()` |
| Put a spied-on method back on the object | `mockRestore()` on that spy |
| Read a different environment at module load | Stub the environment, reset the module cache and dynamically import the module. Undo the stub afterward. |

Module mocks are hoisted. Use `vi.hoisted` for shared factory state or `vi.doMock` before a dynamic import. A top-level import has already evaluated by the time the test body runs. Prefer passing a dependency explicitly when that keeps it local to one test.

## Run a useful failure check

Use `npx vitest run` for a single CI pass. Narrow to a file and a test with `npx vitest run src/search.test.ts -t debounce`. In 5.1, `--last-failed` can reuse local failure history. Run the complete affected suite before reporting success.

When tests disagree between runs, follow the [isolation checks](gemini.md). Include the command, failing title, expected and actual behavior, and whether the test fails by itself.
