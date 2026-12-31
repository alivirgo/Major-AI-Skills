---
title: "Reproduce a test that passes alone"
description: "Isolate Vitest failures caused by process state, module caches, shared resources or concurrent tests."
category: "Testing / Vitest"
tags: ["vitest", "flaky", "isolation", "gemini"]
---

# Reproduce a test that passes alone

Write down the first failing assertion and the file that ran immediately before it. Use the same project, environment variables and dependency versions for each comparison.

1. Run the failing file on its own. If it still fails, compare the DOM or Node environment and whether setup files run before imports.
2. Run it together with the suspected neighbor. Use `--no-file-parallelism` for a serial comparison. Concurrent tests within a file can still overlap.
3. If only the parallel run fails, look for shared ports, directories, mutable accounts or database keys. Allocate independent resources and rerun with the normal worker count.
4. If the failure follows one specific test, check outstanding promises, fake timers, globals and restored spies. A reset module registry cannot undo a write to disk.

When reproducing a shuffled order, save the seed and command with the failure. A retry can reveal intermittent behavior while a single-worker run can reveal resource contention. Keep the original parallel run as the final check. [Isolation](https://vitest.dev/guide/parallelism.html)
